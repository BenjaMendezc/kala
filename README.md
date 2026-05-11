# Kala Frontend Challenge

This project is a React application built with Vite, TypeScript, Ant Design, and TanStack Query. It manages users using the DummyJSON API.

## Features implemented

- **Users List**: A table listing users with a debounced search by name.
- **Data Fetching**: Extracted into a service pattern (`src/services/userService.ts`).
- **State Management**: TanStack Query is used for caching, loading states, and error states. 
- **Pagination Preparation**: TanStack Query is ready for pagination (the `useUsers` hook receives `limit` and `skip`), though UI controls for pagination are intentionally left out as per instructions.
- **User Detail View**: A separate route (`/users/:id`) with rich user information.
- **User Edit Form**: Includes Form validation (simulated PUT request updating the TanStack Query cache locally).
- **Styling**: Basic UI structures built using Ant Design components with custom styles in SCSS.

## Available Scripts

In the project directory, you can run:

### `npm install` or `yarn install`
Installs all the required dependencies.

### `npm run dev` or `yarn dev`
Runs the app in the development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### `npm run build` or `yarn build`
Builds the app for production to the `dist` folder.
