
export function calculateStatistics(measurements) {
    if (measurements.length === 0) {
        return null;
    }

    let total = 0;
    let minimum = Infinity;
    let maximum = -Infinity;

    for (const measurement of measurements) {
        const noise = measurement.noise_level_db;

        total += noise;

        if (noise < minimum) {
            minimum = noise;
        }

        if (noise > maximum) {
            maximum = noise;
        }
    }

    const average = total / measurements.length;

    return {
        count: measurements.length,
        average: average,
        minimum: minimum,
        maximum: maximum
    };
}

export function parseStationId(argument) {
    if (
        argument === undefined ||
        !/^[1-9]\d*$/.test(argument)
    ) {
        return null;
    }

    return Number(argument);
}
