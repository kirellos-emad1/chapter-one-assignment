# Task Manager App

A simple and beautiful React Native task management application built with Expo.

## Features

- **Add Task** - Create new tasks with a description
- **Mark Complete** - Toggle tasks between complete/incomplete with visual feedback
- **Delete Task** - Remove tasks with confirmation alert
- **Task List** - View all tasks in a scrollable list
- **Dark Mode** - Toggle between light and dark themes
- **Onboarding** - First-launch introduction screens
- **Haptic Feedback** - Tactile feedback for interactions

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo CLI
- iOS Simulator / Android Emulator / Expo Go app

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd chapter-one-assignment

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

```bash
# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

## Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx      # Home screen (task list)
│   │   ├── settings.tsx   # Settings screen
│   │   └── _layout.tsx    # Tab navigation
│   └── _layout.tsx        # Root layout
├── components/
│   ├── tasks/             # Task-related components
│   ├── settings/          # Settings components
│   ├── onboarding/        # Onboarding screen
│   └── ui/                # Reusable UI components
├── hooks/
│   ├── useTasks.tsx       # Task state management
│   └── useTheme.tsx       # Theme context
├── assets/styles/         # StyleSheet files
└── types/                 # TypeScript types
```

## Third-Party Libraries

| Library                                     | Purpose          |
| ------------------------------------------- | ---------------- |
| `@react-native-async-storage/async-storage` | Data persistence |

## State Management

The app uses React Context (`useTasks`) for shared task state across components, with AsyncStorage for persistence between app sessions.

## Screenshots

The app features:

- Clean, modern UI with smooth animations
- Visual distinction for completed tasks (strikethrough, muted colors)
- Progress tracking with completion statistics
- Responsive design for all screen sizes
