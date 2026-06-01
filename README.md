# 🎯 Topic Picker Wheel

An interactive spinning wheel app built with **Angular** to randomly select topics and assign them to participants. Perfect for team meetings, study groups, or any scenario where you need to randomly assign topics to people.

![Angular](https://img.shields.io/badge/Angular-21-red) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## Features

- 🎡 **Spinning Wheel** — Animated canvas-based wheel with smooth ease-out spin animation
- 📋 **GoF Design Patterns** — Pre-loaded with all 23 Gang of Four design patterns (Creational, Structural, Behavioral)
- 👥 **Participant Management** — Add participants who get randomly assigned to topics when the wheel spins
- ✅ **Assignment Tracking** — Picked topics and their assigned presenters are tracked in a list
- ➕ **Add/Remove Topics** — Dynamically add or remove topics from the wheel
- 🔄 **Reusable Participants** — Toggle option to keep or remove participants after being picked

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
npm install
```

### Development server

```bash
ng serve
```

Open your browser at `http://localhost:4200/`. The app will auto-reload on file changes.

## How It Works

1. **Add participants** in the left panel
2. **Click "Spin the Wheel!"** to randomly select a topic
3. A **random participant** is assigned to present the selected topic
4. The topic is removed from the wheel and added to the **Assigned** list
5. Toggle **"Remove after picked"** to control whether participants are reused

## Project Structure

```
src/app/
├── components/
│   └── topic-wheel/
│       ├── topic-wheel.component.ts    # Main wheel logic & animation
│       ├── topic-wheel.component.html  # Template with panels
│       └── topic-wheel.component.css   # Styling
├── app.ts                              # Root component
└── app.config.ts                       # App configuration
```

## Built With

- [Angular](https://angular.dev/) — Web framework
- HTML Canvas — Wheel rendering & animation
- TypeScript — Type-safe development

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
