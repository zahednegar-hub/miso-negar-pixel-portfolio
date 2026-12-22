# Miso — Negar Pixel Portfolio

An interactive pixel-art room, retro "Miso OS" desktop and professional portfolio for **Negar Zahed** — UI/UX Designer, Digital Experience Designer, Web Designer, Frontend Developer and Visual Artist.

The project is a real, installable **WordPress theme** (`Miso — Negar Pixel Portfolio`) plus a standalone **live preview** that runs the exact same front-end code.

![Miso room](screenshots/01-room-desktop.png)

> **Design direction:** the room, palette and point-and-click feel follow the reference *Cozy Pixel Room* — a floating isometric room on lavender, pastel pink walls, mint desk and sofa, sunset windows, fairy lights, a wandering pixel cat and a retro cream/pink OS. All artwork, code and sounds are original; nothing was copied from the reference or from other sites.

---

## 1. What is inside

| Deliverable | Where |
| --- | --- |
| WordPress theme source | `miso-negar-pixel-portfolio/` |
| Installable theme ZIP | `miso-negar-pixel-room.zip` |
| Live preview (no WordPress needed) | `preview/index.html` (run a local server, see below) |
| Screenshots (desktop, mobile, OS, gallery, admin) | `screenshots/` |
| QA report | `docs/QA-REPORT.md` |
| Persian install guide | `docs/INSTALL-FA.md` |
| Dev tools (data builder, headless QA runner) | `tools/` |

### Features

- **Interactive pixel room** — 12 clickable object areas, tooltips, pulsing markers, **Miso the pixel cat** who sits, flicks her tail, walks around the floor between furniture and reacts when you pet her (meow, hop, 5-pet secret), a plush cat bed, plant that grows, sparkles and hidden easter eggs. No static character sprite: only the cat lives in the room.
- **Miso OS** — the computer plays a CRT-style opening and an animated boot sequence (progress bar + boot log), then a retro desktop drops in: staggered icons, rising dock, menu bar with clock, trash, Start menu, and draggable / minimizable / maximizable / resizable windows (double-click the title bar to maximize) with open / minimize / close animations and focus ordering. Every OS label, menu, icon, boot line, toast and status text is translated for English and Persian (RTL), and new windows open on the right in Persian.
- **13 apps** — My Portfolio, About Me, My Resume, My Skills, Graphic Design, Photography, Painting & Illustration, UI/UX Design, Web Development, My Projects, AI & Creative Lab, Services, Contact Me. Case studies open in their own OS windows.
- **Real N GALLERY photography** — 28 real photographs by Negar Zahed with categories, filters, captions (client, year, place) and a fullscreen lightbox (prev / next / Esc / arrow keys). No stock photos.
- **Lamp** — Day / Sunset / Night modes with room lighting, lamp glow and a day/night filter.
- **Curtains & weather** — open/close curtains and Clear / Rain / Snow. Weather is drawn only inside the two window panes (pixel rain / snow plus a glass tint); the room itself is never tinted or filtered.
- **Picture frame, sofa, mood board, coffee table** — connect to the gallery, contact window, working values and availability.
- **Original pixel sound design** — all effects are synthesized with the Web Audio API (no audio files, no copyrighted music): click, menu, object, open, close, boot, notify, success, secret. Sound is silent until the first user gesture. Sound ON/OFF, master volume, per-effect volume, optional background music (off by default, toggled from the room radio).
- **Bilingual EN / FA** — full interface and content in English and Persian, RTL/LTR, Vazirmatn for Persian, default language configurable.
- **MISO STUDIO** — WordPress admin panel with 10 tabs: General Settings, Color Studio (live preview, 4 presets, custom presets, reset), Room Editor (background, object positions, tooltips, actions, sprites, links, default phase/weather/lamp), Portfolio Manager (full CRUD), About & Resume, Gallery Manager (media library CRUD), Sound Studio, Typography & Layout, SEO & Social, Backup & Restore (JSON export/import/reset).
- **Responsive & accessible** — 1440 / 1280 / 768 / 390 / 360 px, touch-sized hotspots, keyboard focus, ARIA dialogs, focus trap, Escape to close, skip link, accessible "Index" drawer with every section/app/object, `prefers-reduced-motion` support, semantic fallback content in `<noscript>`.
- **Security & performance** — nonces and capability checks on every admin action, sanitization and escaping, no hardcoded secrets, local fonts, transparent 93 KB WebP room art, lazy-loaded photos, zero front-end dependencies.

### Content sources

All personal data comes from **negarportfolio.ir** and **negarportfolio.ir/gallery** (visited during the build), plus the attached N GALLERY project archive for the real photographs:

- Real projects: Venture Compass, Amirali Majidi, N GALLERY, Atelier Modelworks, Negar Archive, O2Life, Pink Venom AI Hub, UI/UX Explorations. **COFFEE SaaS / Cafe Raees** is stored as a **draft** and is hidden from the public site until its details and permission to publish are confirmed.
- Experience: UI/UX Designer at Aras Foolad International Steel (1 Tir 1404 / June 2025 – now), UI/UX Design Intern at Fekr-e-Modern (2024), Freelance UI/UX Designer (2023 – now), English teacher (~2.5 years, TTC).
- Education: BSc Computer Science, Associate Degree in Networking, Graphic Design Diploma.
- Certificates: the 6 Claude Academy credentials with their real public verification links (academy.claude.com/verify/…).
- Contact: email, phone, website, N GALLERY and GitHub from the live site.

### Honest notes

- **Graphic Design** shows real visual work from Negar's projects (Pink Venom identity, O2Life visual system, Atelier sheet system, interface explorations). **Painting & Illustration** has no published works yet; its window shows an honest empty state and new works appear as soon as they are added in *MISO STUDIO → Portfolio Manager* (kind: Painting / Illustration).
- The shipped room art is an original pixel-art illustration generated for this project; it mirrors the layout and palette of the reference. MISO STUDIO → Room Editor can replace it with any uploaded image.
- Sound effects are synthesized in code. No third-party audio is bundled.
- The live site `negarportfolio.ir` was not changed. This is an independent project.

---

## 2. Install the WordPress theme

**Requirements:** WordPress 6.0+, PHP 8.0+.

1. Download `miso-negar-pixel-room.zip`.
2. In WordPress go to **Appearance → Themes → Add New → Upload Theme**, choose the ZIP and click **Install Now**, then **Activate**.
3. Open the site's front page. The Miso room is the front page automatically.
4. Go to **MISO STUDIO** in the admin menu to edit content, colors, room and sound.

Manual install: copy the folder `miso-negar-pixel-portfolio/` into `wp-content/themes/` and activate it.

The theme stores its settings in the `miso_studio` option and portfolio/gallery items in the `miso_work` post type, so data survives theme deactivation.

## 3. Use MISO STUDIO

| Tab | What you can change |
| --- | --- |
| 01 General Settings | Site/brand name, owner, professional title, intro, biography, location, availability, email, phone, website, gallery, GitHub, default language. |
| 02 Color Studio | 17 room/OS colors with a live preview, 4 built-in presets, custom presets (saved and reusable), reset to the Miso default palette. Save, refresh, and the front page uses the new palette. |
| 03 Room Editor | Room background and night background, default time of day/weather/lamp, and every hotspot: enable/disable, EN/FA label and tooltip, action, X/Y/W/H percent, optional sprite image, optional link. |
| 04 Portfolio Manager | Add / edit / delete projects and case studies (title EN/FA, category, status, year, role, overview, process, technologies, external link, order, featured image from the media library, draft/private). |
| 05 About & Resume | Experience, education, certificates (with verify URLs), services, values, AI statement, translation & language text. One item per line, columns separated by `|`. |
| 06 Gallery Manager | Add photos from the media library (title, category, caption, client, place, order), list the 28 shipped N GALLERY photos, edit or delete your own items. |
| 07 Sound Studio | Enable/disable sound, optional background music, master volume, music volume, and volume for each of the 9 effects. |
| 08 Typography & Layout | Display font (pixel / clean), text scale, room scale. |
| 09 SEO & Social | Meta title, meta description, Open Graph image, favicon, GitHub, LinkedIn, website and gallery URLs. Schema.org Person markup and OG tags are output on the front page. |
| 10 Backup & Restore | Export settings as JSON, restore from JSON, reset all MISO STUDIO settings. |

All actions use WordPress nonces, `manage_options` capability checks, input sanitization and output escaping.

## 4. Live preview without WordPress

The preview runs the same CSS/JS and a generated copy of the same data.

```bash
# from the project root
python -m http.server 8787 --bind 127.0.0.1
# open http://127.0.0.1:8787/preview/
```

Deep links for quick review: `#work`, `#about`, `#hello`, `#os`, `#os/photography`, `#os/resume`, `#os/ailab`, `#gallery`.

If you edit `data/base.json`, `data/projects.json` or `data/photos.json`, rebuild the preview data:

```bash
python miso-negar-pixel-portfolio/tools/build_data.py miso-negar-pixel-portfolio preview
```

## 5. Project structure

```
miso-negar-pixel-portfolio/          ← WordPress theme (zip this folder)
├── style.css                        Theme header + fallback page styles
├── functions.php                    Setup, enqueue, CPT, SEO meta
├── front-page.php                   Miso app mount + <noscript> content
├── header.php / footer.php / index.php
├── inc/
│   ├── helpers.php                  Data loader, option merge, CPT merge
│   ├── admin.php                    MISO STUDIO menu, save/CRUD/backup handlers
│   └── admin-views.php              MISO STUDIO tabs and forms
├── data/
│   ├── base.json                    Settings, palette, presets, room, apps, resume, services, AI lab
│   ├── projects.json                Projects, case studies, graphic works, draft project
│   └── photos.json                  28 N GALLERY photographs (title EN/FA, category, client, year, place)
├── assets/
│   ├── css/miso.css, miso-ui.css, studio.css
│   ├── js/miso-core.js              State, i18n, sound engine, room, sprite, weather, modals
│   ├── js/miso-apps.js              Room actions, lightbox, library, contact, index drawer, sound panel
│   ├── js/miso-os.js                Pixel OS, boot, windows, 13 apps, routing
│   ├── js/studio.js                 MISO STUDIO media picker + live color preview
│   ├── fonts/                       Press Start 2P, Instrument Sans, Vazirmatn (local woff2)
│   └── img/room, photos, projects   Original room art, real photos, real project images
├── tools/build_data.py              Builds preview/data.js from data/*.json
└── readme.txt                       WordPress theme readme

preview/                             Standalone preview (index.html + data.js)
screenshots/                         Real screenshots of room, OS, gallery, admin, mobile
docs/                                QA report + Persian install guide
tools/                               Data builder and headless Chrome QA runner (dev only)
```

Shortcuts used in Miso: `Tab`/`Enter` on hotspots, `Esc` closes top dialog/lightbox/OS, `←`/`→` in the lightbox, `☰ Index` opens a full text index (all sections, apps, room objects and contact links) — also the main accessible alternative to the visual room.

## 6. QA summary

Tested in headless Chrome (desktop 1440, laptop 1280, tablet 768, mobile 390/360, RTL Persian) and in a real WordPress 7.2 install on PHP 8.4 with SQLite. Details, evidence and known limits: [`docs/QA-REPORT.md`](docs/QA-REPORT.md).

| Area | Status |
| --- | --- |
| PHP syntax (all theme files, PHP 8.4) | Pass |
| WordPress install + theme activation | Pass |
| Room, hotspots, phases, weather, curtains, cat (walk + react), plant | Pass |
| Computer boot + Miso OS + 13 apps + windows (drag/min/max/close) | Pass |
| Photography gallery filters + lightbox + case study windows | Pass |
| EN/FA switch, RTL, Persian typography | Pass |
| Sound ON/OFF, per-effect settings, music toggle | Pass (synthesis verified; audible output not checked by a human) |
| MISO STUDIO save, palette persistence after reload, portfolio & gallery CRUD | Pass |
| Backup / restore / reset handlers | Code + PHP lint pass (export download not clicked in the browser test) |
| No JavaScript errors in tested flows | Pass |
| Live site changed | No |

## 7. License

Theme code: GPL-2.0-or-later (WordPress-compatible). Personal content, photographs, project images and room artwork belong to Negar Zahed and may not be reused without permission.

**Built for Negar Zahed — Miso, 2026.**
