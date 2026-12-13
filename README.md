# AI Business Growth & Marketing Automation Platform

React + Vite frontend and Express backend starter covering the seven requested modules.

## Run locally
1. Install Node.js 18+.
2. In the project folder run `npm install`, `npm install --prefix server`, and `npm install --prefix client`.
3. Copy `server/.env.example` to `server/.env` (AI key and MongoDB are optional).
4. Run `npm run dev`.
5. Open http://localhost:5173.

Without an AI key, the assistant uses built-in demo templates. Without MongoDB, leads are stored in memory and reset when the server restarts.

## Deploy to Render
Push this folder to GitHub, then in Render select **New → Blueprint** and connect the repository. Render reads `render.yaml`. After the first deploy, set:
- API service `CLIENT_URL` = your static site URL
- Static site `VITE_API_URL` = your API URL plus `/api`
- API service `MONGODB_URI` = your MongoDB Atlas connection string (optional)
- API service `OPENAI_API_KEY` = your AI provider key (optional)

Redeploy after changing environment variables. See `render.yaml` for service configuration.

This is a learning/demo starter. Add authentication, authorization, rate limiting, input validation, backups and privacy controls before using real customer data.
