# Flexo

Flexo fitness tracking app, built with Next.js (App Router), TypeScript and Tailwind CSS.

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
