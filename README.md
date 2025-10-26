# TimeBuddy

A modern event and calendar management application built with React, TypeScript, and Vite.

## Features

### 🏠 Tampilan Awal (Home View)

- Clean and intuitive homepage
- Quick access to all features
- Feature cards for easy navigation

### ➕ Pembuatan Event (Event Creation)

- Create new events with details
- Set start and end dates/times
- Categorize events (work, personal, meeting, etc.)
- Custom color coding for events

### 📅 Calendar Component

- Interactive calendar view using react-calendar
- Visual event indicators on calendar dates
- Event details display for selected dates
- Color-coded events for easy identification

### 🔄 Menu Sinkronisasi (Sync Menu)

- Manual sync functionality
- Auto-sync settings
- Configurable sync intervals
- Last sync time tracking

### 🔔 Pengaturan Preferensi Notif (Notification Preferences)

- Enable/disable notifications
- Customize reminder timing (5 minutes to 1 day before event)
- Sound and vibration options
- Persistent settings storage

### ⚙️ Pengaturan Preferensi Tampilan Kalender (Calendar Display Preferences)

- Choose default view (Month/Week/Day)
- Set week start day (Sunday/Monday/Saturday)
- Show/hide weekends
- Enable/disable event colors
- Compact view option
- Live preview of settings

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **react-calendar** - Calendar component
- **date-fns** - Date utility library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies (if not already done)

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
timebuddy/
├── src/
│   ├── components/
│   │   ├── Calendar/          # Calendar component
│   │   └── Layout/            # Navigation layout
│   ├── pages/
│   │   ├── Home.tsx           # Home page
│   │   ├── CalendarView.tsx   # Calendar view page
│   │   ├── CreateEvent.tsx    # Event creation form
│   │   ├── SyncMenu.tsx       # Sync settings
│   │   ├── NotificationSettings.tsx  # Notification preferences
│   │   └── CalendarSettings.tsx      # Calendar display preferences
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   ├── App.tsx                # Main app component with routing
│   ├── App.css                # App styles
│   ├── index.css              # Global styles
│   └── main.tsx               # Entry point
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Features Overview

### Navigation

- Top navigation bar with links to all features
- Responsive design for mobile and desktop
- Active route highlighting

### Event Management

- Create events with full details
- View events on calendar
- Color-coded event categories
- All events automatically saved to browser storage

### Data Persistence

All your data is automatically saved to your browser's localStorage, including:

- **Events**: All created events persist across sessions
- **Calendar Providers**: Connected email accounts for sync
- **Notification Settings**: Your notification preferences
- **Calendar Preferences**: Display and view settings
- **Sync Settings**: Auto-sync configuration

Your data persists even when you:

- Navigate between pages
- Close and reopen the browser
- Refresh the page

### Settings

- Notification preferences
- Calendar display customization
- Sync configuration with email authentication

## Notes

This is a **frontend prototype** with no backend integration. Features like synchronization and notifications are simulated for demonstration purposes. To implement these features in production:

1. **Sync**: Integrate with a backend API for cloud storage
2. **Notifications**: Implement browser notifications API or push notifications
3. **Data Persistence**: Use a database instead of localStorage
4. **Authentication**: Add user accounts and authentication

## Original Vite Template Info

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
