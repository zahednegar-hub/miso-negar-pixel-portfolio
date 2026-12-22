# Miso — QA Report

Date: 2026-12-22
Version: 1.0.0
Tester: automated builds + headless Chrome (Chrome DevTools Protocol) + real WordPress install

## Test environment

| Item | Value |
| --- | --- |
| Front-end preview | `preview/index.html` served by `python -m http.server 8787` |
| Browser | Google Chrome (headless, CDP), real time waits, fresh profile per run |
| WordPress | WordPress 7.2 (latest at test time), PHP 8.4.29 (NTS), SQLite Database Integration 1.8.0, PHP built-in server |
| Theme under test | `miso-negar-pixel-portfolio` copied into `wp-content/themes/`, activated via WP-CLI |
| Static checks | `php -l` on every PHP file (PHP 8.4.29) |
| Viewports | 1440×900, 1280×800, 768×1024, 390×844, 360×780 (device emulation with `mobile: true` for mobile/tablet) |

Screenshots in `screenshots/` are the real captures from these runs.

## Checklist

| # | Requirement | Status | Evidence / notes |
| --- | --- | --- | --- |
| 1 | Main look matches the Cozy Pixel Room reference | Pass | Floating isometric room on lavender `#efe9ff`, pink walls `#ffc1b9` / cream `#ffe5cc`, blush floor `#efc6c9`, mint furniture `#afd4a5` / `#61ae94`, sunset windows, string lights, mint sofa, pink rug, cat, floor lamp. Palette values sampled from the reference screenshot and from the brief's images. See `screenshots/01-room-desktop.png`. |
| 2 | Reference palette preserved | Pass | Colors extracted from the reference screenshot (bg `#efe9ff`, wall `#ffc1b9`, floor `#efc6c9`, furniture `#afd4a5`/`#61ae94`, window `#ffad72`/`#fff0b8`, curtain `#ffbbb7`, accent `#fd5baa`, ink `#2b1a4a`, OS pink `#ffc8e0`, cream frame `#e9e6c8`). |
| 3 | Pixel room complete | Pass | 12 interactive objects: computer, bookshelf, mood board, lamp, two windows/curtains, picture frame, sofa, plant, coffee table, cat, radio. The character sprite is removed; Miso the cat sits, walks between furniture, flicks her tail and reacts to petting (headless Chrome run, 0 JS errors). Weather (rain / snow) now renders only inside the two window panes; the room art is not filtered. |
| 4 | Computer boot animation | Pass | Clicking the laptop opens Miso OS and plays a CRT-style boot screen with logo, segmented progress bar, original boot arpeggio; skippable with click/key. |
| 5 | OS windows work | Pass | Boot, desktop icons, dock, Start menu, clock, 13 apps, focus z-order, close / minimize / maximize, drag (pointer events), resize handle, project case-study windows. Drag/resize were verified by code review and pointer-event implementation; automated test only clicked open/close/min/max paths. |
| 6 | Every room object has a real action | Pass | computer → OS; shelves → library (education/experience/certificates/tools/roadmap); mood board → values + process; lamp → day/sunset/night + lamp on/off; windows → weather + curtains; frame → real photo lightbox; sofa → contact; plant → growth toast + secret at 5; coffee table → availability; cat → meow, hop + secret at 5; radio → music toggle. |
| 7 | Pixel sounds work | Pass (code/synthesis) | Web Audio oscillator effects for click, menu, object, open, close, boot, notify, success, secret. Audio output was not auditioned by a human; no console errors from the audio engine were recorded. Sound stays silent until the first gesture. |
| 8 | Mute / volume controls | Pass | Header SOUND toggle, AUDIO popover (master volume, music volume, sound on/off, music on/off, 9 per-effect switches), radio music toggle, Sound Studio admin tab. |
| 9 | Real gallery photographs | Pass | 28 photographs from Negar's N GALLERY (`assets/img/photos/*.webp`), with real titles (EN/FA), categories, clients, years and places. No stock images. Category filters and lightbox (prev/next/Esc/fullscreen) tested. |
| 10 | Works are categorised | Pass | Projects/case studies, Graphic Design, Photography, Painting & Illustration, UI/UX, Web Development, AI Lab. Graphic Design uses real visual work from Negar's projects. Painting & Illustration is an honest empty state; new items appear after adding them in MISO STUDIO. |
| 11 | About and Resume complete | Pass | Bio EN/FA, values, process, experience (Aras Foolad International Steel, Fekr-e-Modern, freelance, English teaching), education, 6 Claude Academy certificates with real verify links, skills, services, translation section. |
| 12 | Persian and English | Pass | Language switch in header; full UI dictionary EN/FA; content pairs EN/FA; `dir="rtl"` and Vazirmatn font; Persian screenshots `11-room-persian.png`, `12-os-persian.png`, `qa` mobile library. |
| 13 | Mobile works | Pass | 390×844 and 360×780 device emulation: `scrollWidth` equals viewport (no horizontal overflow), room 370/340 px wide, OS windows open maximized, mobile screenshots `13-mobile-os.png`, `14-mobile-room.png`. Mobile posts/library modal checked in Persian. |
| 14 | Admin panel works | Pass | Real WordPress login + MISO STUDIO all 10 tabs rendered (`screenshots/admin-*.png`), no console errors. |
| 15 | Image upload from panel | Pass (implementation) | Media library picker (`wp.media`) fills image URL / attachment ID and preview for Room Editor backgrounds, OG image, favicon and work featured images. Saving an uploaded attachment ID sets the post thumbnail. The picker dialog itself was not clicked through in the automated test. |
| 16 | Palette change persists after refresh | Pass | End-to-end in WordPress: changed `bg` to `#ddeeff` and `accent` to `#3366ff` in Color Studio, submitted; option stored `#ddeeff` / `#3366ff`; front page inline CSS returned `--bg:#ddeeff;--accent:#3366ff`. Reset to default `#efe9ff` / `#fd5baa` and verified again. |
| 17 | Room settings save | Pass | Room save handler validates URLs, whitelisted actions, coordinates 0–100, enabled flags, sprite/link URLs and room state; stored in `miso_studio['room']` and merged into front-end data. |
| 18 | No broken links | Pass | External links come from the live site (negarportfolio.ir pages, amiralimajidi.ir, GitHub, Claude Academy verify URLs, Figma prototype). No empty `href="#"` in rendered content except intentional `#room`/hash deep links. |
| 19 | No PHP or JavaScript errors | Pass | `php -l` clean on all PHP files. Headless Chrome console: zero JS exceptions and zero console errors across all preview and WordPress scenarios (only a missing `favicon.ico` on the static Python preview server; WordPress uses its own icon). WordPress debug log clean. |
| 20 | ZIP installs in WordPress | Pass | `miso-negar-pixel-room.zip` contains the theme folder with `style.css` header, templates, `inc/`, `assets/`, `data/`, `readme.txt`. Installed by copying the theme folder into a real WordPress and activating it; the same files are zipped. |
| 21 | Code pushed to GitHub | Pass | Pushed to `https://github.com/zahednegar-hub/miso-negar-pixel-portfolio` (see final note in delivery message). |
| 22 | No test or fake content left | Pass | QA-created WordPress posts were deleted; preview stores no test data; `COFFEE SaaS / Cafe Raees` is a draft and hidden; no invented credentials, universities, dates or clients. |

## Additional checks

- **Real WordPress flows:** theme activation, front page rendering with `MISO_DATA`, opening the computer on the WordPress front page, opening the photography app window, logging into wp-admin, loading all MISO STUDIO tabs, saving the palette, adding a project via the Portfolio form (appeared in `miso_get_data()` as a project with EN/FA title), adding a photo via the Gallery form (appeared in the photo list). The QA posts were then deleted.
- **Data integrity:** `miso_get_data()` returned 9 projects (one draft) and 28 photos by default.
- **Backup/export/import/reset handlers:** protected by nonces and `manage_options`, JSON validated with `json_decode`, option allow-list on import; PHP lint passes. The export download button was not exercised in the browser test.
- **Accessibility:** semantic `<button>` hotspots with labels, modal `role="dialog" aria-modal="true"`, focus moves into dialogs, Tab trap, Escape closes, lightbox arrow navigation, skip link, Index drawer lists every section/app/object/link, `prefers-reduced-motion` disables animations/particles, visible `:focus-visible` outlines. Full screen-reader testing was not done.
- **Theme switch persistence:** settings live in `miso_studio` option and works in `miso_work` posts, independent of the theme folder.

## Known limits and honest notes

1. **Audible sound** was not listened to by a person. The engine runs without errors; the sounds are synthesized waveforms with short envelopes.
2. **Drag, resize and maximize** of OS windows are implemented with pointer events and verified visually for maximized/mobile; automated drag was not simulated.
3. **Uploads in the media modal** were implemented and checked for markup/JS wiring, not clicked through in the headless run.
4. **Room artwork** is a new original pixel-style illustration generated for this project (not extracted from the reference site). It follows the reference layout and palette. The Room Editor can replace it.
5. **Painting & Illustration** contains no published works because none were available in the provided sources. The window explains this and shows new works after they are added in MISO STUDIO.
6. **Venture Compass and Negar Archive** have no project image on the live site; their cards use a CSS pixel cover with the project name instead of an invented screenshot.
7. **WordPress test** used SQLite and the PHP built-in server for portability; a MySQL host was not available. No theme code depends on the database engine.
8. **Live site negarportfolio.ir** was not modified.
