# Official Eduqlasse Interactive Website

‼️‼️**MUST READ FOR ALL DEVELOPERS**‼️‼️

## Styling Guide

**Mockups** are found [here](https://claude.ai/artifact/5NfEiZjYL3JKc7N1dVAeUQ#page-dcb81aee8d83)

1. Keep it simple, do not overcrowd or make it complicated for visitors to look at.
2. Use the colors used on the **Home** Tab to standardize the theme.
3. Make the space you have count, do not make it too blank

## Local Development Guide

This project runs inside a standardized Linux Docker environment using **Bun** for fast dependency installs and live hot-reloading—so you do not need to install Node.js, Bun, or project dependencies directly on your Windows or macOS machine.

---

### 1. Prerequisites

Install and start the following tools before running the project:

- **Git: [Download](https://git-scm.com/downloads)** — To clone the repository and switch branches (branch from `indev` for active development).
- **Docker Desktop: [Download](https://www.docker.com/products/docker-desktop/)** — Required to build and run the local Linux development container (includes Docker Compose v2).
  - **Windows 11 Users:** Ensure **WSL 2** is enabled during Docker Desktop setup and that Docker Desktop is open with **Engine running** (green status in the bottom-left corner) using **Linux containers**.
  - **macOS Users:** Open Docker Desktop from Applications and wait until the whale icon in the menu bar is steady.
- _(Optional)_ **Bun** & **Node.js LTS** — Only needed locally if you add new npm packages and need to update `package-lock.json`.
  - Bun Download [here](https://bun.sh/)
  - Node.js LTS download [here](https://nodejs.org/)

---

### 2. Quick Start (Run in Docker)

1. **Clone the repository and switch to the development branch:**

   ```bash
   git clone <REPO_URL>
   cd <REPO_FOLDER>
   git checkout indev
   ```

2. **Set up environment variables (if `.env.example` exists in the repo):**
   - **macOS / Linux:**
     ```bash
     cp .env.example .env
     ```
   - **Windows PowerShell:**
     ```powershell
     Copy-Item .env.example .env
     ```
     _(Skip this step if the repository does not have a `.env.example` file.)_

3. **Start the development server with live hot-reloading:**

   ```bash
   docker compose up --build --watch
   ```

4. **Open the application in your browser:**
   Navigate to **[http://localhost:8080](http://localhost:8080)** once the terminal shows the dev server is ready.

---

### 3. Day-to-Day Workflow & Common Commands

- **Live Hot-Reloading:** Keep the terminal running while you edit code inside `lab-site/src/`. Docker Compose Watch automatically syncs your saved changes into the running Linux container and refreshes your browser within 1–2 seconds.
- **Stopping the Environment:** Press `Ctrl + C` in the terminal running Compose, then clean up the container:
  ```bash
  docker compose down
  ```
- **Adding New Packages:** Because local development uses **Bun** (`Dockerfile.dev`) while staging/production uses **`npm ci`** (`Dockerfile`), keep `package-lock.json` updated whenever you install a new package inside `lab-site/`:
  ```bash
  cd lab-site
  npm install <package-name>
  ```
  Docker Compose Watch will automatically detect the `package.json` change and rebuild your container.

---

### 4. Troubleshooting

- **`Cannot connect to the Docker daemon` / `dockerDesktopLinuxEngine` error:** Open **Docker Desktop** and wait until the bottom-left status bar shows **Engine running** (green). On Windows, right-click the Docker tray icon and ensure it is set to **Linux containers** (not Windows containers).
- **Port `8080` is already in use:** Stop any other local server or container running on port `8080`, then re-run `docker compose up --watch`.
