# Public Data Hub

A personal data exploration platform that brings multiple public APIs into one ecosystem of interactive web applications.

Public Data Hub is designed as a collection of independent mini-applications. Each application explores a different type of public data, with its own interface, navigation, and user experience.

## Project Goals

- Explore and integrate real-world public APIs.
- Build practical frontend engineering skills.
- Practice API consumption, data visualization, caching, and state management.
- Create independent mini-applications within one unified platform.
- Build clean, maintainable, and scalable frontend architecture.

## Tech Stack

- **React 19** — UI library
- **Vite** — Development and build tooling
- **JavaScript (ES Modules)** — Primary programming language
- **Tailwind CSS v4** — Styling
- **React Router** — Routing and navigation
- **TanStack Query** — API fetching and caching
- **Recharts** — Data visualization
- **Lucide React** — Icons

TypeScript is intentionally not used in this project.

## Planned Applications

| Application                  | Data Provider   | Description                                 |
| ---------------------------- | --------------- | ------------------------------------------- |
| Weather Intelligence         | Open-Meteo      | Weather forecasts and climate data          |
| Indonesia Earthquake Monitor | BMKG            | Earthquake monitoring in Indonesia          |
| Global Seismic Monitor       | USGS            | Global earthquake exploration               |
| Currency Intelligence        | Frankfurter     | Currency conversion and historical rates    |
| Space Explorer               | NASA Open APIs  | Astronomy and space data                    |
| Developer Explorer           | GitHub REST API | Developer profiles and repository analytics |
| Digital Library              | Open Library    | Book and author discovery                   |
| Recipe Explorer              | TheMealDB       | Recipe discovery and exploration            |

## Architecture

Public Data Hub consists of two main layers:

### 1. Global Platform

The main dashboard and application catalog.

- Global sidebar and header.
- Dashboard overview.
- Application discovery and navigation.
- Consistent global design system.

### 2. Independent Applications

Each API application has its own layout, sidebar, navigation, and visual identity.

Applications share the platform's foundational design principles but are not required to use identical page layouts.

## Development Principles

- Use JavaScript only (`.js` and `.jsx`).
- Keep the architecture simple and understandable.
- Separate API services from UI components.
- Build and test one API integration at a time.
- Handle loading, error, and empty states.
- Use caching where appropriate.
- Keep each application independent and maintainable.
- Never commit API keys, tokens, passwords, or private credentials.

## Getting Started

### Requirements

- Node.js
- npm

### Installation

```bash
git clone https://github.com/mufarizal/public-data-hub.git
cd public-data-hub
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Status

**Status: Foundation Setup**

The initial React + Vite project has been configured with Tailwind CSS, React Router, TanStack Query, Recharts, and Lucide React.

The next milestone is building the Global Platform before implementing individual API applications.

## License

This project is currently developed as a personal learning and engineering project.
