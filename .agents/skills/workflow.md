# Full-Stack Workflow Skill

This skill provides instructions for running and maintaining the Express + Next.js environment.

## Running the Application

### 1. Backend Development
```bash
cd backend
npm install
npm run dev
```
- API will be available at: `http://localhost:3000/api`
- Swagger/Docs: (If implemented) at `/api-docs`

### 2. Frontend Development
```bash
cd frontend
npm install
npm run dev
```
- UI will be available at: `http://localhost:3001` (automatically detects port conflict with BE)
- Configured to call BE via `http://localhost:3000/api`

## Maintenance Tasks

### Adding a new API endpoint
1. Create a model in `backend/src/models/` (if needed).
2. Create a controller in `backend/src/controllers/`.
3. Register the route in `backend/src/routes/` and link it in `index.js`.

### Adding a new UI Page
1. Create a new folder in `frontend/src/app/` (e.g., `src/app/users/page.tsx`).
2. Update the sidebar menu in `frontend/src/app/page.tsx` (or a central layout component) to include the new link.

## Environment Variables
- **Backend**: `.env` in `backend/` directory.
- **Frontend**: `.env.local` in `frontend/` directory.
    - `NEXT_PUBLIC_API_URL=http://localhost:3000/api`
