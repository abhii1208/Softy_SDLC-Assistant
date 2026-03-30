# SDLC AI Assistant

SDLC AI Assistant is a full-stack SaaS-style platform that turns raw project requirements into structured outputs across the software development life cycle.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- AI: OpenAI with prompt chaining and a dummy fallback mode

## Run

```bash
npm install
npm run dev:server
npm run dev:client
```

## Server env

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/sdlc-ai-assistant
JWT_SECRET=replace-this-secret
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
CLIENT_URL=http://localhost:5173
```

## Client env

```env
VITE_API_BASE_URL=http://localhost:5000/api
```
