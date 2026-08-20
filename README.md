# Social Engagement Dashboard

The project frontend is the React app in `front_end/`.

## Run locally

To run the whole platform from one terminal:

```powershell
python run_platform.py
```

This starts the React frontend and prints its local URL. If `backend/main.py`,
`main.py`, or `api/main.py` exists, the launcher starts that Python backend too.
Press `Ctrl+C` once to stop all processes.

If the backend uses a custom command, configure it before launching:

```powershell
$env:BACKEND_COMMAND = "uvicorn backend.main:app --reload --port 8000"
python run_platform.py
```

The current repository has no Python API entry point yet, so the frontend runs
in its existing CSV/demo mode until the backend is added.

### Frontend-only commands

From the project root:

```powershell
npm.cmd install:frontend
npm.cmd start
```

Open `http://localhost:5173`.

For a production build:

```powershell
npm.cmd run build
npm.cmd run preview
```

PowerShell may block the `npm.ps1` shim on this machine; use `npm.cmd` as shown above.

## Data flow

The React app loads exported CSV files from `front_end/public/data/`. Replace those files with the latest notebook exports to refresh the dashboard. The app falls back to demo data when an expected CSV is unavailable.

The supported files and schemas are documented in `front_end/README.md`. Runtime CSV upload is available inside the app through the upload control.

## Backend integration

The prediction simulator supports two modes:

- Demo mode: client-side heuristic, no backend required.
- API mode: `POST /api/predict` through the Vite proxy to `http://localhost:8000/predict`.

To point to a different API during development, set `VITE_API_URL`, for example:

```powershell
$env:VITE_API_URL = "http://localhost:8000/predict"
npm.cmd start
```

The current notebook is not itself an HTTP server. The next backend step is to expose the trained preprocessing/model pipeline through a small FastAPI or Flask service, keeping the request fields aligned with `front_end/src/types/ml.ts` and the response shape used by `front_end/src/services/predictionService.ts`.
