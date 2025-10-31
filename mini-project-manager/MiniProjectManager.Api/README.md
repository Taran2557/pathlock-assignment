# MiniProjectManager.Api

.NET 8 Web API with JWT auth, Projects & Tasks (SQLite), and Smart Scheduler.

## Run
```bash
dotnet restore
dotnet run
```
- Swagger UI at `/swagger`.
- Configure JWT secret in `appsettings.json` (`Jwt:Secret`).

## Endpoints (Auth required except /auth/*)
- POST /api/auth/register
- POST /api/auth/login
- GET /api/projects
- POST /api/projects
- GET /api/projects/{id}
- DELETE /api/projects/{id}
- POST /api/projects/{projectId}/tasks
- PUT /api/tasks/{taskId}
- DELETE /api/tasks/{taskId}
- POST /api/v1/projects/{projectId}/schedule
