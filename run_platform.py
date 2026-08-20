"""Run the Social Engagement frontend and optional Python backend together.

Usage:
    python run_platform.py

The frontend is always started through the root npm script. A backend is started
when one of these files exists:
    backend/main.py
    main.py
    api/main.py

Set BACKEND_COMMAND to override backend startup, for example:
    $env:BACKEND_COMMAND = "uvicorn backend.main:app --reload --port 8000"
"""

from __future__ import annotations

import os
import shlex
import signal
import subprocess
import sys
import time
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parent
FRONTEND_URL = "http://localhost:5173"
BACKEND_URL = "http://localhost:8000"


def command_parts(command: str) -> list[str]:
    """Parse a command using the platform's shell quoting rules."""
    return shlex.split(command, posix=os.name != "nt")


def find_backend_command() -> list[str] | None:
    configured = os.environ.get("BACKEND_COMMAND")
    if configured:
        return command_parts(configured)

    candidates: Iterable[tuple[Path, list[str]]] = (
        (ROOT / "backend" / "main.py", [sys.executable, str(ROOT / "backend" / "main.py")]),
        (ROOT / "main.py", [sys.executable, str(ROOT / "main.py")]),
        (ROOT / "api" / "main.py", [sys.executable, str(ROOT / "api" / "main.py")]),
    )
    for file_path, command in candidates:
        if file_path.exists():
            return command
    return None


def start_process(command: list[str], name: str) -> subprocess.Popen[str]:
    print(f"Starting {name}: {' '.join(command)}")
    return subprocess.Popen(command, cwd=ROOT, text=True)


def stop_process(process: subprocess.Popen[str] | None, name: str) -> None:
    if process is None or process.poll() is not None:
        return
    print(f"Stopping {name}...")
    process.terminate()
    try:
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait()


def main() -> int:
    npm_command = "npm.cmd" if os.name == "nt" else "npm"
    frontend: subprocess.Popen[str] | None = None
    backend: subprocess.Popen[str] | None = None

    try:
        frontend = start_process([npm_command, "start"], "React frontend")
        backend_command = find_backend_command()

        if backend_command:
            backend = start_process(backend_command, "Python backend")
        else:
            print("No Python backend entry point found.")
            print("Frontend demo mode is available. Add backend/main.py or set BACKEND_COMMAND for live inference.")

        print(f"Frontend: {FRONTEND_URL}")
        if backend:
            print(f"Backend:  {BACKEND_URL}")
        print("Press Ctrl+C to stop the platform.")

        while True:
            if frontend.poll() is not None:
                print(f"React frontend exited with code {frontend.returncode}.")
                return frontend.returncode or 0
            if backend and backend.poll() is not None:
                print(f"Python backend exited with code {backend.returncode}.")
                return backend.returncode or 0
            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\nShutdown requested.")
        return 0
    finally:
        stop_process(backend, "Python backend")
        stop_process(frontend, "React frontend")


if __name__ == "__main__":
    raise SystemExit(main())
