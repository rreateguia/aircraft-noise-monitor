# Aircraft Noise Monitor CLI

A command-line interface (CLI) developed with Node.js to interact with the Aircraft Noise Monitor REST API.

## Overview

The CLI allows users to retrieve aircraft noise measurements, monitoring stations, and registered aircraft. It also provides statistical analysis of noise measurements, with the option to filter results by monitoring station.

## Technologies

- Node.js
- JavaScript (ES Modules)
- REST API (FastAPI)
- Node.js built-in Fetch API
- Node.js Test Runner

## Requirements

- Node.js 18 or later.
- Docker Desktop (to run the backend using Docker Compose).
- The Aircraft Noise Monitor backend running at `http://localhost:8000`.

## Setup

1. Start Docker Desktop.
2. Open a terminal in the root directory of the Aircraft Noise Monitor project.
3. Start the backend using Docker Compose:

   ```bash
   docker compose up -d
   ```

4. Navigate to the CLI directory:

   ```bash
   cd cli
   ```

5. Install dependencies:

   ```bash
   npm install
   ```

## Available Commands

All commands must be executed from the `cli` directory.

### Retrieve Data

Display all aircraft noise measurements:

```bash
npm start -- measurements
```

Display all monitoring stations:

```bash
npm start -- stations
```

Display all registered aircraft:

```bash
npm start -- aircraft
```

### Noise Statistics

Calculate statistics for all available measurements:

```bash
npm start -- statistics
```

Calculate statistics for a specific monitoring station:

```bash
npm start -- statistics --station 1
```

The statistical analysis includes:

- Number of measurements
- Average noise level (dB)
- Minimum noise level (dB)
- Maximum noise level (dB)

### Help

Display the available commands and options:

```bash
npm start -- --help
```

## Testing

Run the automated tests using Node.js built-in test runner:

```bash
npm test
```

The tests cover:

- Correct calculation of noise statistics.
- Handling of empty measurement arrays.
- Calculation with a single measurement.
- Validation of monitoring station IDs.
- Rejection of invalid, negative, zero, and decimal station IDs.

## Notes

- The CLI communicates with the backend through HTTP requests.
- The backend must be running before executing commands that retrieve data.
- The `--` separator is required to pass command-line arguments through npm to the CLI application.
- No additional HTTP client library is required because Node.js provides the Fetch API natively.