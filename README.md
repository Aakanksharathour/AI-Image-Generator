# AI Image Generator (MERN + OpenAI)

Full-stack app: React (Vite) + Tailwind frontend, Express + MongoDB + OpenAI backend.

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **OpenAI API key** with access to image generation (`gpt-image-1`)

## Setup (step by step)

### 1. Clone / open the project

```bash
cd "AI Image Generator"
```

### 2. Backend environment

Copy the example env file and edit values:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Edit `.env`:

- `MONGO_URI` — your MongoDB connection string
- `OPENAI_API_KEY` — from [OpenAI API keys](https://platform.openai.com/api-keys)
- `PORT` — default `5000` (optional)
- `CLIENT_ORIGIN` — default `http://localhost:5173` (CORS; optional)
- `JWT_SECRET` — long random string for signing auth tokens
- `JWT_EXPIRES_IN` — token expiry (default `7d`, optional)

### 3. Install dependencies

From the project root:

```bash
npm install
npm run install:all
```

Or install separately:

```bash
cd server && npm install
cd ../client && npm install
```

### 4. Optional: client env for production builds

```bash
copy client\.env.example client\.env
```

Set `VITE_API_URL` to your API origin if the frontend is not served behind the same proxy (e.g. `http://localhost:5000`). For local dev with Vite, you can leave it empty.

### 5. Run the app

**Terminal A — backend:**

```bash
cd server
npm run dev
```

**Terminal B — frontend:**

```bash
cd client
npm run dev
```

Or run both from the root (after `npm install` in root for `concurrently`):

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:5000](http://localhost:5000) (health: `GET /api/health`)

## API

| Method | Path | Description |
|--------|------|---------------|
| `POST` | `/api/auth/register` | Body: `{ "name":"...", "email":"...", "password":"..." }` — create account |
| `POST` | `/api/auth/login` | Body: `{ "email":"...", "password":"..." }` — login and get token |
| `GET` | `/api/auth/me` | Requires `Authorization: Bearer <token>` — current user |
| `POST` | `/api/generate-image` | Body: `{ "prompt": "..." }` — generates image, saves to DB |
| `GET` | `/api/images` | Lists all images, newest first |
| `GET` | `/api/health` | Health check |

`/api/generate-image` and `/api/images` now require auth and are scoped to the logged-in user.

## Project structure

```
server/
  config/       # DB connection
  controllers/  # Route handlers
  models/       # Mongoose models
  routes/       # Express routers
  index.js      # Entry
client/
  src/
    api/        # Axios instance
    components/
    pages/
```

## Production build (client)

```bash
cd client
npm run build
```

Serve the `client/dist` folder with any static host and set `VITE_API_URL` to your deployed API URL before building.

## License

MIT (use as you like).
