
const API_URL = "http://localhost:8000";
import {
    calculateStatistics,
    parseStationId
} from "./statistics.js";
async function fetchData(endpoint, title) {
    try {
        const response = await fetch(
            `${API_URL}${endpoint}`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        const data = await response.json();

        console.log(title);
        console.table(data);

    } catch (error) {
        console.error("API connection failed:");
        console.error(error.message);
    }
}

async function getStatistics(stationId = null) {
    try {
        const response = await fetch(
            `${API_URL}/api/measurements`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        let measurements = await response.json();

        // Filter measurements by station
        if (stationId !== null) {
            measurements = measurements.filter(
                measurement => measurement.station_id === stationId
            );
        }

        if (measurements.length === 0) {
            console.log("No measurements available.");
            return;
        }

        const statistics = calculateStatistics(measurements);

        console.log("\nAircraft Noise Statistics");

        if (stationId !== null) {
            console.log(`Station ID: ${stationId}`);
        }

        console.log("-------------------------");
        console.log(`Number of measurements: ${statistics.count}`);
        console.log(`Average noise: ${statistics.average.toFixed(2)} dB`);
        console.log(`Minimum noise: ${statistics.minimum} dB`);
        console.log(`Maximum noise: ${statistics.maximum} dB`);

    } catch (error) {
        console.error("Statistics calculation failed:");
        console.error(error.message);
    }
}


function showHelp() {
    console.log(`
        Aircraft Noise Monitor CLI

        Usage:
        npm start -- measurements
        npm start -- stations
        npm start -- aircraft
        npm start -- statistics
        npm start -- statistics --station ID

        Options:
        --help       Display this help message
        --station    Filter statistics by station ID
        `);
}


const command = process.argv[2];

if (command === "--help" || command === "help") {
    showHelp();

} else if (command === "measurements") {
    fetchData(
        "/api/measurements",
        "Aircraft Noise Measurements:"
    );

} else if (command === "stations") {
    fetchData(
        "/api/stations",
        "Monitoring Stations:"
    );

} else if (command === "aircraft") {
    fetchData(
        "/api/aircraft",
        "Registered Aircraft:"
    );

} else if (command === "statistics") {

    const stationIndex = process.argv.indexOf("--station");

    let stationId = null;
    let invalidArguments = false;

    if (stationIndex !== -1) {
        const stationArgument = process.argv[stationIndex + 1];

        stationId = parseStationId(stationArgument);

        if (stationId === null) {
            console.log("Error: Please provide a valid positive station ID.");
            invalidArguments = true;
        }
    }

    if (!invalidArguments) {
        getStatistics(stationId);
    }

} else {
    console.log("Unknown command.");
    console.log("Available commands:");
    console.log("  measurements");
    console.log("  stations");
}

