# HabitFlow

A habit tracking app built with React, Vite, Tailwind CSS, Express, and PostgreSQL.

## Run the demo

Only Node.js 20+ is required for demo mode:

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Without PostgreSQL, the app opens with an empty, non-persistent habit list. Use the database setup below for persistent data.

## Run with PostgreSQL

Docker is the easiest way to run PostgreSQL with persistent data:

```bash
sudo bash scripts/start-database.sh
npm run dev
```

The first Docker startup automatically applies the schema with an empty database. Database files are kept in the `habitflow_postgres_data` Docker volume. `sudo` is only needed on systems where your user cannot access the Docker socket.

Useful commands:

```bash
sudo docker ps --filter name=habitflow-postgres
sudo docker logs habitflow-postgres
sudo docker stop habitflow-postgres
```

Restore the database to its original demo habits and sample progress:

```bash
npm run db:reset -- --confirm
```

Clear all habits and check-ins:

```bash
npm run db:clear -- --confirm
```

- Frontend: http://localhost:5173
- API: http://localhost:3001/api

## Main API routes

- `GET/POST /api/habits`
- `GET/PATCH/DELETE /api/habits/:id`
- `POST/DELETE /api/habits/:id/checkins`
- `GET /api/statistics`

Run tests and create a production build:

```bash
npm test
npm run build
```

## Deploy from GitHub

This repository includes a `render.yaml` Blueprint that deploys the React frontend, Express API, and PostgreSQL database. Express serves the production frontend from the same URL, and the database schema is applied automatically when the service starts.

1. Push this repository to a public GitHub repository.
2. In Render, choose **New > Blueprint** and connect the repository.
3. Review the `habitflow-app` web service and `habitflow-db` database, then apply the Blueprint.
4. Open the generated `onrender.com` URL after deployment finishes.

The Blueprint uses Render's free instance types for a hobby/demo deployment. Free web services can sleep when idle, and free PostgreSQL databases expire after 30 days. Select paid plans in Render before relying on the app for durable production data.
