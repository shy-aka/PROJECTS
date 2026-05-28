# shyakatv-inventory

Inventory management system with React frontend and Express backend.

## Usage

```bash
npx shyakatv-inventory
```

This creates two folders in your current directory:
- **`backend/`** — Express API (MongoDB)
- **`frontend/`** — React + Vite app

### Run backend

```bash
cd backend
npm install   # auto-creates .env from .env.example
npm start
```

> Requires MongoDB running locally on port 27017.
> Edit `backend/.env` to change the database URI.

### Run frontend

```bash
cd frontend
npm install
npm run dev
```
