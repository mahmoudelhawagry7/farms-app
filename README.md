# Farms: poultry farm management app

Arabic-first (RTL) mobile app for running a poultry farm: cycles, weights, expenses, sales, invoices, sensor readings and daily reminders. Built with React Native and Expo, rebuilt screen by screen from a Figma design. Runs on Android as an APK and in the browser.

**Live demo:** https://mahmoudelhawagry7.github.io/farms-app/

The web build is the mobile layout, so open it on a phone or in a narrow browser window.

## Screens

| | |
|---|---|
| ![Dashboard](docs/screenshots/01-dashboard.png) <br> Dashboard — farm KPIs | ![Cycles](docs/screenshots/02-cycles.png) <br> Cycles — start and track a batch |
| ![Weights](docs/screenshots/03-weights.png) <br> Weights — average bird weight | ![Cycle expenses](docs/screenshots/04-cycle-expenses.png) <br> Cycle expenses |
| ![Cycle report](docs/screenshots/05-cycle-report.png) <br> End-of-cycle report | ![General expenses](docs/screenshots/06-expenses.png) <br> General expenses |
| ![Sales](docs/screenshots/07-sales.png) <br> Sales — record a sale | ![Invoice](docs/screenshots/08-invoice.png) <br> Sales invoice |
| ![Accounts](docs/screenshots/09-accounts.png) <br> Accounts and roles | ![Reminders](docs/screenshots/10-reminders.png) <br> Reminders and notes |
| ![Sensors](docs/screenshots/11-sensors.png) <br> Barn monitoring | ![Guide](docs/screenshots/12-guide.png) <br> Rearing guide and weight calculator |
| ![Assistant](docs/screenshots/13-assistant.png) <br> Farm assistant | |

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
