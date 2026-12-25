# Garden of words

An anime-inspired React experiment: a rainy landing page with a Japanese umbrella you can spin and
the current temperature at your location. Built with Vite, React and Framer Motion, with a Capacitor
wrapper for Android.

> **The sign-up and sign-in screens are a mock.** There is no backend: nothing is checked, stored or
> sent. Don't type a real password into them.

## Setup

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Environment variables

None. Weather comes from [Open-Meteo](https://open-meteo.com), which needs no API key. If you allow
location access, your coordinates are sent to Open-Meteo; otherwise London is used.

## Scripts

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the development server      |
| `npm run build`     | Build for production into `dist/` |
| `npm run preview`   | Serve the production build        |
| `npm test`          | Run the tests                     |
| `npm run lint`      | Run ESLint                        |
| `npm run typecheck` | Type check the Capacitor config   |
| `npm run format`    | Format the code with Prettier     |

## Android

Needs Android Studio and the Android SDK. `cap sync` generates Gradle files that are not committed,
so run it before opening the project for the first time.

```sh
npm run build
npx cap sync android
npx cap open android
```

## Deployment

The site is a static Vite build. `vercel.json` adds basic security headers, including one that stops
other sites from embedding the page in a frame.
