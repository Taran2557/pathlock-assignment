# Mini Project Manager (NET 8 + React TS)

Two apps:
- **MiniProjectManager.Api/** — .NET 8 Web API (SQLite + JWT)
- **mini-pm-web/** — React + TypeScript (Vite)

## Prerequisites
- .NET SDK 8.x
- Node.js 18+ and npm

## 1) Backend — run
```bash
cd MiniProjectManager.Api
dotnet restore
# Edit appsettings.json and set a long random Jwt:Secret (required)
dotnet run
```
- Note the URL printed (e.g., http://localhost:5143) and open `/swagger` to test.

## 2) Frontend — run
```bash
cd mini-pm-web
cp .env.example .env
# set VITE_API_BASE_URL to the backend URL (e.g., http://localhost:5143)
npm i
npm run dev
```
Open the shown local URL.

## Default Flow
1. Register a user (email + password >= 6) via UI or Swagger (`/api/auth/register`).
2. Login — the UI stores JWT and uses it on all API calls.
3. Create a Project, then add/modify/delete Tasks inside it.
4. Smart Scheduler: on a project page, paste JSON body and click **Get Order**.

### Example JSON for Scheduler
```json
{
  "tasks": [
    { "title": "Design API", "estimatedHours": 5, "dueDate": "2025-10-25", "dependencies": [] },
    { "title": "Implement Backend", "estimatedHours": 12, "dueDate": "2025-10-28", "dependencies": ["Design API"] },
    { "title": "Build Frontend", "estimatedHours": 10, "dueDate": "2025-10-30", "dependencies": ["Design API"] },
    { "title": "End-to-End Test", "estimatedHours": 8, "dueDate": "2025-10-31", "dependencies": ["Implement Backend", "Build Frontend"] }
  ]
}
```

## Deployment (bonus)
- Backend to Render: build `dotnet publish -c Release -o out`, start `dotnet out/MiniProjectManager.Api.dll`.
- Frontend to Vercel: set env `VITE_API_BASE_URL` to the backend URL, build via `npm run build`.
