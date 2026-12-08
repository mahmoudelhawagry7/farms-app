# Farms: poultry farm management app

Arabic-first (RTL) mobile app for running a poultry farm: cycles, weights, expenses, sales, invoices, sensor readings and daily reminders. Built with React Native and Expo, rebuilt screen by screen from a Figma design. Runs on Android as an APK and in the browser.

**Live demo:** https://mahmoudelhawagry7.github.io/farms-app/

The web build is the mobile layout, so open it on a phone or in a narrow browser window.

## Screens

| | |
|---|---|
| <img src="docs/screenshots/01-dashboard.png" width="300" alt="Dashboard"> <br> Dashboard: farm KPIs | <img src="docs/screenshots/02-cycles.png" width="300" alt="Cycles"> <br> Cycles: start and track a batch |
| <img src="docs/screenshots/03-weights.png" width="300" alt="Weights"> <br> Weights: average bird weight | <img src="docs/screenshots/04-cycle-expenses.png" width="300" alt="Cycle expenses"> <br> Cycle expenses |
| <img src="docs/screenshots/05-cycle-report.png" width="300" alt="Cycle report"> <br> End-of-cycle report | <img src="docs/screenshots/06-expenses.png" width="300" alt="General expenses"> <br> General expenses |
| <img src="docs/screenshots/07-sales.png" width="300" alt="Sales"> <br> Sales: record a sale | <img src="docs/screenshots/08-invoice.png" width="300" alt="Invoice"> <br> Sales invoice |
| <img src="docs/screenshots/09-accounts.png" width="300" alt="Accounts"> <br> Accounts and roles | <img src="docs/screenshots/10-reminders.png" width="300" alt="Reminders"> <br> Reminders and notes |
| <img src="docs/screenshots/11-sensors.png" width="300" alt="Sensors"> <br> Barn monitoring | <img src="docs/screenshots/12-guide.png" width="300" alt="Guide"> <br> Rearing guide and weight calculator |
| <img src="docs/screenshots/13-assistant.png" width="300" alt="Assistant"> <br> Farm assistant | |

Navigation is a single stack with a side drawer that lists all 13 screens.

## Stack

- Expo SDK 58, React Native 0.88, React 19
- TypeScript in strict mode
- `expo-router` for file-based routing (one file per screen in `src/app`)
- `react-native-web` for the browser build
- No state library: one module-level store in `src/data/index.ts`. No Redux, no Zustand, no AsyncStorage.
- GitHub Actions builds a release APK on every push to `main`

## Run it

```bash
npm install
npx expo start          # dev server, scan the QR with Expo Go
npx expo start --web    # same app in the browser
npx tsc --noEmit        # type check
```

Static web build:

```bash
npx expo export --platform web --output-dir dist
```

## Layout

```
src/app/        one file per route (13 screens + _layout)
src/ui/         shared components: app bar, drawer, cards, inputs, buttons
src/data/       sample data and the drawer nav list
src/theme.ts    colors, radii, shadows
src/rtl.ts      RTL helpers
```

## Web deployment

The demo is served from the `gh-pages` branch. Build and patch it with:

```bash
npx expo export --platform web --output-dir dist
node scripts/patch-web.js dist
```

`scripts/patch-web.js` sets the page title and social preview tags, copies `docs/og.png` into the build, writes `404.html` as the catch-all, and puts a copy of `index.html` in a folder per route so `/sales` and the other deep links return 200 instead of a 404. `.nojekyll` stops GitHub Pages from dropping the `_expo` folder. `app.json` sets `experiments.baseUrl` to `/farms-app` so assets resolve under the project path. `scripts/make-og.py` regenerates the preview image from the screenshots.

## What is not built yet

- All data is sample data held in memory. Nothing is saved, so a reload resets the app.
- The PDF and Excel buttons on the cycles and invoice screens are visual only; they do not export anything yet.
- The sensors screen shows fixed sample readings; no device or backend is connected.
- The accounts screen is a UI mock, there is no authentication.
- Arabic only.

## License

MIT, see [LICENSE](LICENSE).
