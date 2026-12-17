# UserHub

A responsive React user directory application built with Vite, React Router, Context API, and Tailwind CSS (including light and dark modes).

## Tech Stack

- **React** (functional components, Hooks, Context API)
- **React Router** (`react-router-dom`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Jest & React Testing Library** (with Babel + `jsdom`)

## Project Structure

```text
src/
  components/   # Reusable UI components (Header, UserCard, SearchBar, states, etc.)
  context/      # AuthContext (localStorage) and ThemeContext (light/dark mode)
  hooks/        # Custom hooks (useFetch)
  pages/        # Route pages (LoginPage, UsersPage, UserDetailPage)
  services/     # API service (JSONPlaceholder users endpoints)
  utils/        # Helpers (phoneValidation, getInitials)
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Sign in**

   Use the mock phone number:

   ```text
   +254712345678
   ```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Build for production
- `npm test` — Run Jest and React Testing Library tests
- `npm run lint` — Run Oxlint
