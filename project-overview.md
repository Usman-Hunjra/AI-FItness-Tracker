# Project Overview

## 1. Tech Stack

### App Framework and Runtime

- Expo SDK ~54.0.33
- React 19.1.0
- React Native 0.81.5
- Expo Router ~6.0.23
- React Navigation (bottom tabs) ^7.4.0, elements ^2.6.3, native ^7.1.8

### UI, Styling, and UX

- NativeWind ^4.2.2 (Tailwind for React Native)
- Tailwind CSS ^3.4.19
- DM Sans fonts via @expo-google-fonts/dm-sans ^0.4.2
- React Native Reanimated ~4.1.1
- React Native SVG 15.12.1
- Lottie React Native ~7.3.1
- Lucide React Native ^0.577.0
- Expo Haptics ~15.0.8
- Expo Image ~3.0.11

### Forms and Validation

- React Hook Form ^7.71.2
- Zod ^4.3.6
- @hookform/resolvers ^5.2.2

### State Management

- Redux Toolkit ^2.11.2
- React Redux ^9.2.0

### Data, Storage, and Auth

- Supabase JS ^2.99.1
- Expo SQLite ~16.0.10 (localStorage adapter)
- AsyncStorage 2.2.0
- Expo Auth Session ~7.0.10
- @react-native-google-signin/google-signin ^16.1.2

### Device APIs and Native Features

- Expo Notifications ~0.32.16
- Expo Background Fetch ~14.0.9
- Expo Task Manager ~14.0.9
- Expo Sensors ~15.0.8 (Pedometer)
- Expo Camera ~17.0.10
- Expo Image Picker ~17.0.10
- Expo Device ~8.0.10
- Expo Linking ~8.0.11
- Expo Constants ~18.0.13
- Expo Status Bar ~3.0.9
- Expo Splash Screen ~31.0.13
- Expo System UI ~6.0.9

### Networking and Utilities

- Axios ^1.13.6
- clsx ^2.1.1
- tailwind-merge ^3.5.0
- react-native-url-polyfill ^3.0.0

### Payments

- RevenueCat SDK: react-native-purchases ^9.12.0, react-native-purchases-ui ^9.12.0

### Tooling and Build

- EAS (expo build tooling) ^0.1.0
- Expo Dev Client ~6.0.20
- TypeScript ~5.9.2
- ESLint ^9.25.0 with eslint-config-expo ~10.0.0
- Babel preset for Expo ^54.0.10

### Backend and Edge Functions (Supabase)

- Supabase Edge Functions (Deno)
- Deno std http server 0.168.0 (in functions)
- @supabase/supabase-js@2 for Deno (in functions)
- jose@5 (JWT signing in notification queue)

### External APIs and Services

- ExerciseDB API (workout plan generation)
- FatSecret API (food search via OAuth 1.0a)
- Firebase Cloud Messaging (FCM) for push delivery
- Expo Push Notification service
- OpenAI GPT-4o mini (listed in About screen)

## 2. Functional Requirements

### Core Features

- Authentication with email/password, Google sign-in, email verification, and password reset.
- 8-step onboarding capturing personal data, goals, activity level, workout preferences, dietary preferences, water goals, weight targets, and notification preferences.
- AI-driven workout plan generation (home and gym plans) and storage in Supabase.
- Home dashboard showing calorie intake, macro progress, steps, active minutes, water intake, and today’s workout.
- Activity analytics: workouts summary, nutrition charts, water progress, body stats, and workout history.
- Workout plan browsing with daily cards and workout details per day.
- Exercise execution flow with set tracking, rest timers, stopwatch, and automatic workout logging.
- Nutrition tracking with daily meals, macro totals, and meal item breakdowns.
- Meal scanning via camera to analyze macros and detected items (Supabase Edge Function).
- Water logging with quick add, deletion, and goal-based celebration notification.
- In-app notifications queue and inbox with read/unread status.
- Push notification registration, scheduling, and delivery (Supabase + FCM + Expo).
- Profile management (avatar upload, personal details, fitness goals, health data, theme preference).
- Support and feedback flow (Help Center FAQs, report a problem submission).
- Offline detection with modal alert and retry.

### User Flows

- Sign up with email or Google -> email confirmation (if required) -> onboarding steps -> plan generation -> home.
- Log in -> routed to onboarding if incomplete, otherwise tabs.
- Forgot password -> request reset email -> return to login.
- Home -> view daily metrics -> jump to scan meal or workouts.
- Scan meal -> capture photo -> analyze -> review macros and detected foods -> save or scan again.
- Workouts -> select plan type (home/gym) -> view day -> open workout -> start exercise -> complete sets -> log workout.
- Activity -> review nutrition trends, water goal, body stats, workout history.
- Profile -> edit profile, fitness goals, health data, notification settings, account security.
- Notifications -> view inbox -> open linked screen or clear all.
- Report problem -> submit feedback entry to Supabase.

### Screens / Modules

- Root and routing: app/\_layout.tsx (session routing, onboarding gating, offline modal).
- Auth: login, register, forgot-password, auth callback.
- Onboarding: steps 1-8 (profile, goals, activity level, workout prefs, nutrition prefs, targets, reminders, summary).
- Tabs: Home, Activity, Workouts, Profile.
- Workouts: workout day detail, exercise detail.
- Scan: camera-based meal analysis and result sheet.
- Notifications: inbox and notification settings.
- Profile group: edit profile, fitness goals, health data, account security, help center, report problem, about, theme.
- UI components: buttons, inputs, toggles, charts, avatar, onboarding shell, in-app notification banner.

### Integrations

- Supabase (Auth, Database, Storage, Edge Functions).
- Supabase Edge Functions:
  - generate-workout-plan (ExerciseDB-powered plan generation)
  - hyper-service (FatSecret food search)
  - register-push-token (FCM token registration)
  - send-push-notification (Expo push delivery)
  - process-notification-queue (FCM queue worker)
  - schedule-reminders (hourly workout/meal reminders)
- ExerciseDB API for exercise library data.
- FatSecret API for food search results.
- Expo Notifications + FCM for push delivery.
- Google Sign-In for OAuth login.
- Expo Camera + Haptics for meal scanning UX.
