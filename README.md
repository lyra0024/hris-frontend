# HRIS Frontend (React)

Single-page application for employee registration and management. Talks to the Laravel API in `hris-backend`.

---

## Technology stack

| Technology | Version |
|------------|---------|
| Node.js | **20.19+** (or **22 LTS**; tested on 22.x / 25.x) |
| npm | **10+** |
| React | **^19.2.6** |
| TypeScript | **~6.0.2** |
| Vite | **^8.0.12** |

### Main npm packages

| Package | Version |
|---------|---------|
| `react` / `react-dom` | ^19.2.6 |
| `react-router-dom` | ^7.15.1 |
| `axios` | ^1.16.1 |
| `tailwindcss` | ^4.3.0 |
| `@tailwindcss/vite` | ^4.3.0 |
| `flowbite` | ^4.0.2 |
| `flowbite-react` | ^0.12.17 |
| `react-icons` | ^5.6.0 |
| `@vitejs/plugin-react` | ^6.0.1 |
| `typescript` | ~6.0.2 |
| `eslint` | ^10.3.0 |

---

## Prerequisites

1. **Node.js 20.19 or newer** — [https://nodejs.org](https://nodejs.org)  
   Check: `node -v`
2. **npm** — installed with Node. Check: `npm -v`
3. **Backend API running** — complete [hris-backend/README.md](../hris-backend/README.md) first

---

## Step-by-step setup

### 1. Go to the frontend folder

```bash
cd hris-frontend
```

(From the project root: `cd hris-system/hris-frontend`.)

### 2. Install dependencies

```bash
npm install
```

This creates `node_modules/` and may take a few minutes the first time.

### 3. Environment file

Copy the example file:

```bash
cp .env.example .env
```

Default contents:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Full URL to the Laravel API (must include `/api`) |

If the backend runs on another port (e.g. `8001`):

```env
VITE_API_BASE_URL=http://localhost:8001/api
```

### 4. Start the development server

```bash
npm run dev
```

Vite prints a local URL, usually:

**http://localhost:5173**

Open that URL in your browser.

### 5. Keep the backend running

In a **second terminal**, from `hris-backend`:

```bash
php artisan serve
```

Both processes must run at the same time during development.

---

## How the dev server talks to the API

`vite.config.ts` proxies requests so the browser can use the same origin:

| Browser path | Proxied to |
|--------------|------------|
| `/api/*` | `http://localhost:8000/api/*` |
| `/storage/*` | `http://localhost:8000/storage/*` |

So you can leave `VITE_API_BASE_URL=http://localhost:8000/api` or use `/api` if you change the client to a relative URL — the current app uses the full URL from `.env`.

Profile photo URLs from the API are resolved against the backend host (see `src/utils/profilePhoto.ts`).

---

## npm scripts

| Script | Command | Purpose |
|--------|---------|---------|
| Development | `npm run dev` | Start Vite with hot reload |
| Production build | `npm run build` | Typecheck + build to `dist/` |
| Preview build | `npm run preview` | Serve `dist/` locally |
| Lint | `npm run lint` | Run ESLint |

---

## Project layout (frontend)

```
src/
├── api/              # Axios client & API calls
├── components/       # UI (forms, table, layout, modals)
├── context/          # App-wide state (master data, feedback)
├── hooks/            # e.g. useEmployeeForm
├── pages/            # List, create, edit, detail
├── styles/           # CSS
├── theme/            # Flowbite theme
├── types/            # TypeScript types
└── utils/            # Validation, formatters
```

---

## Application routes

| Path | Page |
|------|------|
| `/` | Redirects to employees |
| `/employees` | Employee list |
| `/employees/new` | Register employee |
| `/employees/:id` | Employee detail |
| `/employees/:id/edit` | Edit employee |

---

## Production build (optional)

```bash
npm run build
```

Output is in `dist/`. Serve with any static host, or:

```bash
npm run preview
```

For production you must configure the API URL via `VITE_API_BASE_URL` at build time and ensure CORS/storage URLs point to your live backend.

---

## Troubleshooting

| Problem | Solution |
|---------|------------|
| Blank page / console errors | Run `npm install`; use Node 20.19+ |
| `Failed to load employees` | Start backend: `php artisan serve` |
| Dropdowns empty | Backend: `php artisan db:seed` |
| Photos not showing | Backend: `php artisan storage:link`; `APP_URL=http://localhost:8000` |
| Changes not visible | Hard refresh; confirm `npm run dev` is running |
| Port 5173 in use | Vite will offer the next port in the terminal |
| API works in Postman but not UI | Check `VITE_API_BASE_URL` in `.env` |

---

## Related docs

- **[../README.md](../README.md)** — Full project overview
- **[../hris-backend/README.md](../hris-backend/README.md)** — API & database setup
