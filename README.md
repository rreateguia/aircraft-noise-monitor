
# Aircraft Noise Monitoring

A full-stack web application for monitoring aircraft noise measurements at monitoring stations.

The project includes two frontend implementations: a traditional Vanilla JavaScript frontend and a modern React frontend. Both communicate with the same FastAPI backend and share the same SQLite database.

## Architecture

- **Frontend 1:** HTML, CSS, Vanilla JavaScript, Chart.js
- **Frontend 2:** React, Vite, Recharts
- **Backend:** Python, FastAPI
- **Database:** SQLite with SQLModel
- **Web server / Reverse proxy:** Nginx
- **Containerization:** Docker and Docker Compose

## Requirements

### For Docker
- Docker Desktop
- Git (if cloning the repository)

### For local development
- Python 3
- Node.js and npm (for React)
- Git (if cloning the repository)

---

## Getting Started with Docker

Docker Compose builds and starts the backend and both frontend implementations.

### 1. Clone the repository

```bash
git clone https://github.com/rreateguia/aircraft-noise-monitor.git
cd aircraft-noise-monitor
```

### 2. Build and start the application

```bash
docker compose up --build -d
```

The first build downloads the required base images and installs the dependencies. Subsequent builds can reuse Docker's build cache.

### 3. Access the application

| Service | URL |
|---|---|
| Vanilla JavaScript Frontend | http://localhost:8080 |
| React Frontend | http://localhost:8081 |
| Backend API | http://localhost:8000 |
| API documentation (Swagger) | http://localhost:8000/docs |
| Measurements endpoint (Vanilla) | http://localhost:8080/api/measurements |
| Measurements endpoint (React) | http://localhost:8081/api/measurements |

Both frontends communicate with the same backend and database. Measurements created or deleted in one frontend are reflected in the other.

### 4. Check container status

```bash
docker compose ps
```

### 5. View application logs

```bash
docker compose logs -f
```

### 6. Stop the application

```bash
docker compose down
```

**Database persistence:** SQLite data is stored in a named Docker volume (`aircraft_noise_data`). The data remains available when containers are stopped or recreated.

To remove the containers AND the database volume:

```bash
docker compose down -v
```

**Warning:** `docker compose down -v` permanently deletes the persisted database volume and its data.

---

## Local Development

### 1. Backend (FastAPI)

From the project root:

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```powershell
cd backend
python -m pip install -r requirements.txt
```

Start the development server:

```powershell
fastapi dev main.py
```

The backend will be available at:

- API: http://127.0.0.1:8000
- Swagger documentation: http://127.0.0.1:8000/docs

### 2. React Frontend

Open a second terminal and navigate to the project root.

Install the dependencies:

```powershell
cd frontend-react
npm install
```

Start the Vite development server:

```powershell
npm run dev
```

The terminal will display the local development URL, normally:

http://localhost:5173

If that port is already occupied, Vite automatically selects another available port.

**API connection:** The Vite development server proxies `/api` requests to `http://localhost:8000`. Make sure the FastAPI backend is running.

### 3. Vanilla JavaScript Frontend

The Vanilla JavaScript frontend is served through Nginx in the Docker setup.

To run it with its API proxy configured, start the Docker services:

```bash
docker compose up -d backend frontend
```

Then open:

http://localhost:8080

---

## Testing

Run the backend tests from the `backend` directory:

```bash
python -m pytest -q
```

---

## Project Structure

```text
aircraft-noise-monitor/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   └── tests/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── Dockerfile
│   └── nginx.conf
│
├── frontend-react/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── nginx.conf
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── README.md
```
