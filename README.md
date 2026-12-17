# UserHub

A responsive, accessible React user directory application built for a technical interview—featuring `+254` phone authentication, protected routing, live search filtering, detailed user profiles, dark/light theme switching, and automated Jest + React Testing Library tests.

---

## Quick Demo Credentials

Use this phone number on the `/login` page to sign in:

```text
+254712345678
```
<img width="1843" height="918" alt="image" src="https://github.com/user-attachments/assets/ef1b222f-567c-44f6-94cc-0a25c3cb3357" />
<img width="1825" height="848" alt="image" src="https://github.com/user-attachments/assets/f307f8a1-7218-40d0-bafd-a08ec4f31879" />
<img width="1774" height="816" alt="image" src="https://github.com/user-attachments/assets/1358db08-036d-49ff-b779-e9d390f63237" />


---

## Features

- **Phone Authentication & Route Protection**
  - Validates required input and Kenyan `+254` phone format (`+254` followed by 9 digits).
  - Persists login session in `localStorage` (`userhub_auth`) via React Context (`AuthContext`).
  - Protects `/` and `/users/:id` with `ProtectedRoute`, redirecting unauthenticated users to `/login`, with one-click **Logout** in the header.
- **User Directory & Real-Time Search**
  - Fetches users from the [JSONPlaceholder Users API](https://jsonplaceholder.typicode.com/users).
  - Filters users instantaneously while typing by **name**, **email**, or **company name**.
  - Displays a clean **"No users found"** state when search queries have no matches.
- **User Profile Details**
  - Clicking any user card opens `/users/:id` with structured **Contact**, **Company**, and **Address** cards plus a **Back to users** navigation link.
- **Resilient Async UI States**
  - Dedicated animated loading skeletons (`LoadingState`) and error alerts (`ErrorMessage`) for both the directory list and detail view.
- **Light & Dark Mode + Mobile/Tablet Responsiveness**
  - Supports light and dark themes (`ThemeContext`) with `prefers-color-scheme` detection, `localStorage` persistence (`userhub_theme`), and a manual toggle button.
  - Responsive grid layouts (1 column on mobile, 2 columns on tablet, 3 columns on desktop) and keyboard `focus-visible` accessibility.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **UI Library** | React 19 (Functional Components, Hooks, Context API) |
| **Routing** | React Router (`react-router-dom` v7) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Build Tool** | Vite |
| **Testing** | Jest, React Testing Library, `@testing-library/user-event`, Babel, `jsdom` |
| **Linting** | Oxlint |

---

## Architecture & Folder Structure

The codebase is organized by responsibility so components, state, data fetching, and utilities stay modular and easy to test:

```text
src/
├── components/         # Reusable UI & layout components
│   ├── EmptyState.jsx
│   ├── ErrorMessage.jsx
│   ├── Header.jsx
│   ├── LoadingState.jsx
│   ├── ProtectedRoute.jsx
│   ├── SearchBar.jsx
│   ├── ThemeToggle.jsx
│   └── UserCard.jsx
├── context/            # Application-wide state providers
│   ├── AuthContext.jsx # Session state & localStorage persistence
│   └── ThemeContext.jsx# Light/dark theme state & DOM class syncing
├── hooks/              # Custom React hooks
│   └── useFetch.js     # Generic data fetching hook with AbortController cleanup
├── pages/              # Route-level pages & component integration tests
│   ├── LoginPage.jsx
│   ├── LoginPage.test.jsx
│   ├── UserDetailPage.jsx
│   ├── UsersPage.jsx
│   └── UsersPage.test.jsx
├── services/           # API communication layer
│   └── userService.js  # JSONPlaceholder endpoints & HTTP error handling
├── utils/              # Pure utility functions & unit tests
│   ├── getInitials.js
│   ├── phoneValidation.js
│   └── phoneValidation.test.js
├── App.jsx             # Providers and route definitions
├── index.css           # Tailwind CSS entry & dark mode variant
├── main.jsx            # BrowserRouter root mount
└── setupTests.js       # Jest DOM matchers & TextEncoder polyfill for React Router
```

---

## Technical Highlights

- **Race-Condition & StrictMode Safe Fetching:** The custom `useFetch` hook cancels in-flight `fetch` calls with `AbortController` on unmount or dependency change, avoiding stale state updates.
- **Testable Routing Setup:** `<BrowserRouter>` lives in `src/main.jsx` while `<Routes>` lives in `src/App.jsx`, allowing tests to render `<App />` inside `<MemoryRouter>` cleanly.
- **Jest + React Router Compatibility:** Configured Babel (`babel.config.cjs`) and a `TextEncoder`/`TextDecoder` polyfill in `src/setupTests.js` so React Router runs smoothly in `jsdom` without Vitest.

---

## Routes

| Path | Access | Description |
| --- | --- | --- |
| `/login` | Public | Phone number login form with validation (redirects to `/` if already logged in) |
| `/` | Protected | Searchable user directory grid |
| `/users/:id` | Protected | Detailed view for the selected user |
| `*` | Fallback | Redirects unknown paths to `/` |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`) and sign in with `+254712345678`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm test` | Runs all Jest & React Testing Library test suites |
| `npm run lint` | Runs Oxlint across the project |

---

## Testing

Run the full automated test suite:

```bash
npm test
```

Current coverage includes **3 test suites (14 tests)**:
- **Unit tests (`phoneValidation.test.js`):** Required validation, `+254` prefix checks, digit length, non-digit rejection, and whitespace trimming.
- **Auth & Login integration tests (`LoginPage.test.jsx`):** Protected route redirects, validation messages, mock credential error, successful login + `localStorage` persistence, and logout flow.
- **Directory & Search integration tests (`UsersPage.test.jsx`):** Loading skeleton state, rendered user cards, live filtering by name/email/company, empty search state, and fetch failure error alert.
