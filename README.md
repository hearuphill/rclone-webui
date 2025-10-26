# Rclone WebUI

This project is a modern web interface for [rclone](https://github.com/rclone/rclone), built with Next.js, TypeScript 5.9, Tailwind CSS 4, and Material UI.

WARNING: this project is still in development, please do not use it in production environment

## Tech Stack

- **Next.js 15** (client-side only, no SSR)
- **TypeScript 5.9**
- **Tailwind CSS 4**
- **Material UI 7**
- **TanStack Query (React Query)** for data fetching
- **React 19**

## Features

- Manage rclone connections
- Monitor sync status and pending jobs
- Browse and explore remote files
- Dark mode support
- Fully responsive design
- Type-safe with TypeScript

## How to Use

If you already have rclone installed in your local PC, just run:

```bash
rclone rcd --rc-web-gui --rc-web-gui-update --rc-web-fetch-url="https://s3.yuudi.dev/rwa/embed/version.json"
```

## Development

1. Install rclone if you haven't already
2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build

To build the application for production:

```sh
npm run build
```

The production build will be in the `dist` folder.

## Architecture

This is a client-side only Next.js application that uses:

- **React hooks** (`useEffect`, `useState`, etc.) for component state
- **TanStack Query** for data fetching and caching
- **Material UI** for the component library
- **Tailwind CSS 4** with CSS layers for styling
- **TypeScript 5.9** for type safety

The application structure follows Next.js App Router conventions:

- `src/app/` - Pages and layouts
- `src/components/` - Reusable React components
- `src/lib/` - API clients and utilities
- `src/hooks/` - Custom React hooks
- `src/contexts/` - React context providers
- `src/types/` - TypeScript type definitions
- `src/utils/` - Helper functions

## Contribute

If you feel like coding, translating or just want to help, please check [CONTRIBUTING.md](./docs/CONTRIBUTING.md)
