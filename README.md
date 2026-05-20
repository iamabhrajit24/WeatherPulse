# WeatherPulse

> [!NOTE]
> **Hackathon 2024 Project & Extension**
> This project is a direct extension of the previous **weatherresponsivedesign** codebase. Originally developed as a project submission for **Hackathon 2024**, the system is architected to support future hardware-level integrations. If physical IoT sensors and actuators are introduced in the future, hardware-based additions can be implemented seamlessly; otherwise, the project operates as a localhost telemetry automation simulator.

**WeatherPulse** is a localhost-based intelligent weather automation & monitoring platform. It is a production-inspired full-stack system designed to simulate real-world automation workflows, such as smart agriculture, environmental monitoring, and IoT telemetry systems.

The platform is optimized for local development, minimal resource consumption, and beginner-friendly setup. It demonstrates advanced concepts like state-based automation, circuit breakers, caching, cleanup scheduling, and threshold-based telemetry storage.

## 🚀 Features

- **Live Weather Dashboard**: Real-time environmental tracking (temperature, humidity, wind, condition) using OpenWeatherMap.
- **Stateful Automation Engine**: Automatically manages virtual devices (sprinklers, drones, cooling fans) based on weather conditions.
- **Resiliency & Reliability**: Built-in Circuit Breaker pattern to handle OpenWeatherMap API failures gracefully, along with Retry logic.
- **Optimized Storage**: Saves telemetry data *only* when significant environmental changes occur (threshold-based change detection) to save database space.
- **Automatic Cleanup Jobs**: Node-cron schedulers delete old telemetry (7 days) and resolved alerts (3 days) to maintain a lightweight MongoDB instance.
- **Notification Infrastructure**: Discord and Telegram alert integration for system failures, state changes, and safety warnings.
- **System Monitoring**: View API health, cache size, and Circuit Breaker states in real-time.
- **API Documentation**: Interactive Swagger/OpenAPI documentation.

## 🛠️ Technology Stack

**Frontend**
- React.js (Vite)
- Tailwind CSS
- Axios
- Recharts
- Lucide React (Icons)

**Backend**
- Node.js & Express.js
- MongoDB Community Edition & Mongoose
- node-cron (Scheduling)
- Pino (Logging)
- Swagger UI Express

## 📂 Project Structure

```
WeatherPulse/
├── backend/
│   ├── src/
│   │   ├── config/          # DB Config
│   │   ├── controllers/     # Route Controllers
│   │   ├── models/          # MongoDB Schemas
│   │   ├── routes/          # REST API Routes
│   │   ├── schedulers/      # Cron Jobs (Weather & Cleanup)
│   │   ├── services/        # Business Logic & Automation
│   │   └── utils/           # Cache, Circuit Breaker, Logger
│   ├── server.js            # Entry Point
│   └── swagger.yaml         # API Docs
└── frontend/
    ├── src/
    │   ├── components/      # UI Components
    │   ├── services/        # API Service Layer
    │   ├── App.jsx          # Main App
    │   └── main.jsx         # React Entry
    ├── tailwind.config.js
    └── vite.config.js
```

## ⚙️ Localhost Setup Guide

### Prerequisites
1. **Node.js** (v18+)
2. **MongoDB Community Edition** (running on default port `27017`)
3. **OpenWeatherMap API Key** (Free Tier)

### 1. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd WeatherPulse/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file by copying the example:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your **OpenWeatherMap API Key** and optional Discord/Telegram credentials.
5. Start the backend server:
   ```bash
   npm run dev
   ```
   *(Server will run on `http://localhost:5000`)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd WeatherPulse/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(Dashboard will run on `http://localhost:3000`)*

## 🔒 Git Setup & Credentials Security

To ensure your sensitive API keys, credentials, and dependency modules are not pushed to GitHub, follow these guidelines:

1. **Root `.gitignore` File**: A root-level `.gitignore` has been added. It automatically excludes all `node_modules` folders, `.env` config files, build outputs, and logs from Git tracking.
2. **Environment Variables**: Always store your keys in `backend/.env`. The file `backend/.env.example` serves as a public template. Never commit the actual `.env` file.
3. **Verifying Exclusions**: Before pushing, run `git status` to verify that `.env` and `node_modules` are not listed under untracked/modified files.

## 📚 API Documentation
Once the backend is running, you can access the interactive Swagger API documentation at:
**[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

## 💡 Architecture & Optimization Overview

### Storage Optimization (Free-Tier Efficiency)
WeatherPulse aggressively minimizes database writes to operate efficiently on free tiers. The `WeatherService` incorporates a **Threshold-Based Change Detection** algorithm. Telemetry data is only persisted if:
- Temperature changes by > 0.5°C
- Humidity changes by > 5%
- Wind speed changes by > 2 m/s
- General weather condition changes (e.g., Clear to Rain)

### Stateful Automation & Decision Engine
The `AutomationEngine` evaluates incoming telemetry against safety and optimization rules. It maintains a virtual state of devices (e.g., `sprinkler_system`, `drone_fleet`). The engine prevents duplicate commands and only logs actions when a state transition occurs (e.g., turning off drones when wind speed exceeds safe limits).

### Scalability Roadmap
While currently optimized for localhost, the platform is structured for easy cloud migration:
- Replace in-memory `CacheService` with Redis.
- Containerize frontend and backend using Docker.
- Migrate from `node-cron` to external queue workers (e.g., BullMQ) for distributed scheduling.
- Replace Local MongoDB with MongoDB Atlas.
