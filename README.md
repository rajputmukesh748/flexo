# Flexo

Frontend-only prototype of the Flexo fitness tracking app, built with Next.js (App Router), TypeScript and Tailwind CSS.
There is no backend: all data comes from dummy files in `src/data`, and the AI coach returns canned replies.

## Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Exercise library

![Exercise library](docs/screenshots/exercises.png)

### Exercise detail

Animated demo, muscle map, steps, common mistakes and safety notes.

![Exercise detail](docs/screenshots/exercise-detail.png)

### Workout plans

Your plans plus recommended Beginner, Intermediate and Advanced 6-day programs.

![Workout plans](docs/screenshots/workouts.png)

### Workout plan detail

![Workout plan detail](docs/screenshots/workout-detail.png)

### AI coach

![AI coach](docs/screenshots/ai-coach.png)

### Progress

![Progress](docs/screenshots/progress.png)

### Profile and daily targets

Calorie and macro targets update as you edit your details.

![Profile](docs/screenshots/profile.png)

### Settings

![Settings](docs/screenshots/settings.png)

### Login

![Login](docs/screenshots/login.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

```bash
npm run dev           # start the dev server
npm run build         # production build
npm test              # run unit and component tests (Vitest)
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm run format        # format with Prettier
```

## Structure

```
src/
├── app/
│   ├── (auth)/        login, register
│   └── (app)/         dashboard, profile, workouts, exercises, ai-coach, progress, settings
├── components/
│   ├── layout/        sidebar, mobile nav, logo
│   ├── ui/            Button, Card, Badge, FormField, ...
│   └── <feature>/     components used by a single feature
├── data/              dummy data (exercises, motions, workouts, progress, user, coach replies)
├── hooks/             useChat
├── lib/               helpers (utils, dates, plans, nutrition)
└── types/             shared TypeScript types
docs/screenshots/      images used in this README
*.test.ts(x)           tests sit next to the code they cover
```

## Notes

- "Today" is pinned to `DEMO_TODAY` in `src/lib/dates.ts` so the dashboard always has data.
- Changes made in forms (profile, progress entries, chat) live in component state and reset on refresh.
- Exercise demos are animated stick figures defined in `src/data/motions.ts`. Add a new exercise by adding its details to `src/data/exercises.ts` and its keyframes to `motions.ts`.
- Calorie and macro targets (Profile page) come from `src/lib/nutrition.ts` using the Mifflin-St Jeor formula. They are estimates, not medical advice.
- Swap `src/data/*` for API calls when a backend exists. Page components already take plain typed data.

## Updating the screenshots

Build and start the app, then capture each page with any headless Chromium browser, for example:

```bash
npm run build && PORT=3100 npm start
```

```bash
chromium --headless=new --hide-scrollbars --window-size=1440,1100 --virtual-time-budget=20000 \
  --screenshot=docs/screenshots/dashboard.png http://localhost:3100/dashboard
```
