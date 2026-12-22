// Dev-only CDP runner: node tools/cdp-test.mjs <scenarios.json>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const chrome = cfg.chrome;
const tmp = cfg.tmp;
const profile = path.join(tmp, 'chrome-cdp-' + Date.now());
const port = 9333;
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--mute-audio',
  '--remote-debugging-port=' + port, '--user-data-dir=' + profile, '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find(t => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('no devtools');
}

const results = [];
try {
  const ws = new WebSocket(await getWs());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const errors = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + JSON.stringify(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('CONSOLE ' + m.params.args.map(a => a.value || a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    return r.result?.result?.value;
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
  for (const sc of cfg.scenarios) {
    errors.length = 0;
    await send('Emulation.setDeviceMetricsOverride', { width: sc.width, height: sc.height, deviceScaleFactor: 1, mobile: !!sc.mobile });
    await send('Page.navigate', { url: sc.url });
    await sleep(sc.loadWait || 2600);
    for (const a of (sc.actions || [])) {
      if (a.click) {
        const r = await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(a.click)}); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
        if (r !== 'ok') errors.push('CLICK ' + a.click + ' -> ' + r);
        await sleep(a.wait || 600);
      } else if (a.key) {
        await send('Input.dispatchKeyEvent', { type: 'keyDown', key: a.key, code: a.key, windowsVirtualKeyCode: a.code || 27 });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', key: a.key, code: a.key, windowsVirtualKeyCode: a.code || 27 });
        await sleep(a.wait || 300);
      } else if (a.goto) { await send('Page.navigate', { url: a.goto }); await sleep(a.wait || 2200); }
      else if (a.focus) {
        const r = await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(a.focus)}); if(!e) return 'MISSING'; e.focus(); if(e.type!=='hidden') e.value=''; return 'ok';})()`);
        if (r !== 'ok') errors.push('FOCUS ' + a.focus + ' -> ' + r);
        if (a.text) await send('Input.insertText', { text: a.text });
        await sleep(150);
      } else if (a.fill) {
        const r = await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(a.fill)}); if(!e) return 'MISSING'; e.value=${JSON.stringify(a.value)}; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); return 'ok';})()`);
        if (r !== 'ok') errors.push('FILL ' + a.fill + ' -> ' + r);
        await sleep(200);
      } else if (a.eval) { await evaluate(a.eval); await sleep(a.wait || 300); }
      else if (a.wait) await sleep(a.wait);
      if (a.shot) {
        const s = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(cfg.outDir, a.shot), Buffer.from(s.result.data, 'base64'));
      }
    }
    await sleep(700);
    const metrics = await evaluate(`JSON.stringify({iw:innerWidth, ih:innerHeight, sw:document.documentElement.scrollWidth, bw:document.body.scrollWidth, room:(()=>{const r=document.querySelector('#room')?.getBoundingClientRect();return r?{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}:null})(), modal:!!document.querySelector('#miso-modal .modal-root'), os:document.querySelector('#os')?.classList.contains('is-open'), wins:document.querySelectorAll('.os-win').length, text:document.title})`);
    if (sc.shot) {
      const s = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(cfg.outDir, sc.shot), Buffer.from(s.result.data, 'base64'));
    }
    let mObj = {}; try { mObj = metrics ? JSON.parse(metrics) : { missing: true }; } catch (e) { mObj = { parse: String(metrics) }; }
    results.push({ name: sc.name, metrics: mObj, errors: [...new Set(errors)] });
  }
  ws.close();
} catch (e) {
  results.push({ fatal: String(e) });
} finally {
  proc.kill();
}
console.log(JSON.stringify(results, null, 1));
