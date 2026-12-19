# Apps

A single home page that links all my web apps, each with its own icon. It installs on the phone like a real app.

| App | Link | What it is |
|---|---|---|
| <img src="icons/apps/darts.svg" width="32"> Darts | https://dart01.vercel.app | Scorer for 501 and Cricket, stats, World Championship results ([repo](https://github.com/Drsch8/dart01)) |
| <img src="icons/apps/zeitkonto.svg" width="32"> Zeitkonto | https://arbeitszeit-alpha.vercel.app | Time tracking and overtime ([repo](https://github.com/Drsch8/arbeitszeit)) |
| <img src="icons/apps/tagebuch.svg" width="32"> Tagebuch | https://tagebuch-one.vercel.app | Diary ([repo](https://github.com/Drsch8/tagebuch)) |
| <img src="icons/apps/gymbook.svg" width="32"> GymBook | https://gymbook-murex.vercel.app | Training log ([repo](https://github.com/Drsch8/gymbook)) |
| <img src="icons/apps/doppelkopf.svg" width="32"> Doppelkopf | https://counter-olive-three.vercel.app | Doppelkopf score counter ([repo](https://github.com/Drsch8/counter)) |
| <img src="icons/apps/foto.svg" width="32"> Foto | https://foto-teal.vercel.app | Photo portfolio ([repo](https://github.com/Drsch8/foto)) |

## Put it online (once)

This is a plain static site: no build step, no dependencies.

1. Go to vercel.com → **Add New… → Project** and import `Drsch8/Apps`.
2. Framework preset: **Other**. Leave the build settings empty and click **Deploy**.
3. The page is then live at `apps-….vercel.app`. Every push to `main` updates it.

(GitHub Pages works too: Settings → Pages → Branch `main`, folder `/`.)

## Get it on the Home Screen like an app

### iPhone / iPad (Safari)
1. Open the hub URL in **Safari**.
2. Tap **Share** (the square with the arrow pointing up). If you can't see the toolbar, swipe up a little or tap **•••** first.
3. Scroll down and choose **Add to Home Screen** (German: *Zum Home-Bildschirm*).
4. Check the name and tap **Add** (*Hinzufügen*).

After that the icon opens the hub full screen, without Safari's bars. Since iOS 16.4 this also works from Chrome and Edge through their Share menu.

### Android (Chrome)
1. Open the hub URL in **Chrome**.
2. Tap **⋮** at the top right.
3. Choose **Add to Home screen → Install**. Some versions call it **Install app** (German: *Zum Startbildschirm hinzufügen* / *App installieren*).
4. Confirm. The icon then shows on the Home Screen and in the app drawer.

Samsung Internet: **≡ → Add page to → Home screen**.

### One icon per app
Each app can be added the same way: open the app itself, then do the same steps. The hub is just the quickest way to reach all of them from one icon.

## Files

- `index.html`: the page, with styles and script inline
- `manifest.webmanifest`: name, colours and icons for installing (Android/Chrome)
- `sw.js`: small service worker so the hub opens even when offline
- `icons/hub.svg`: the hub's own icon; `icons/*.png` are rendered from it (`apple-touch-icon.png` is for iOS)
- `icons/apps/*.svg`: one icon per app

## Adding a new app

Copy one `<li>…</li>` block in `index.html`, then change the link, name, text and icon. Put the new icon in `icons/apps/` and add it to the `FILES` list in `sw.js`. Also bump `CACHE` (e.g. `apps-v2`) so phones pick up the change.
