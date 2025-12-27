# Task Manager App

A simple and beautiful React Native task management application built with Expo.

## Features

- **Add Task** - Create new tasks with a description
- **Mark Complete** - Toggle tasks between complete/incomplete with visual feedback
- **Delete Task** - Remove tasks with confirmation alert
- **Task List** - View all tasks in a scrollable list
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
│   ├── index.tsx #HomeScreen
│   └── _layout.tsx        # Root layout
├── components/
│   ├── tasks/             # Task-related components
│   └── ui/                # Reusable UI components
├── assets/styles/         # StyleSheet files
└── types/                 # TypeScript types
```



## State Management

This version use only useState for state mangement passing props from the main screen to all the children components

## Screenshots

The app features:

- Clean, modern UI with smooth animations
- Visual distinction for completed tasks (strikethrough, muted colors)
- Progress tracking with completion statistics
- Responsive design for all screen sizes
