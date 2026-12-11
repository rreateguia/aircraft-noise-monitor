
import test from "node:test";
import assert from "node:assert/strict";

import { 
    calculateStatistics,
    parseStationId
} from "../statistics.js";

test("Calculate statistics correctly", () => {

    const measurements = [
        { noise_level_db: 40 },
        { noise_level_db: 50 },
        { noise_level_db: 60 }
    ];

    const result = calculateStatistics(measurements);

    assert.deepEqual(result, {
        count: 3,
        average: 50,
        minimum: 40,
        maximum: 60
    });

});

test("Return null when measurements are empty", () => {

    const measurements = [];

    const result = calculateStatistics(measurements);

    assert.equal(result, null);

});

test("Calculate statistics with a single measurement", () => {

    const measurements = [
        { noise_level_db: 45 }
    ];

    const result = calculateStatistics(measurements);

    assert.deepEqual(result, {
        count: 1,
        average: 45,
        minimum: 45,
        maximum: 45
    });

});

test("Parse a valid station ID", () => {
    const result = parseStationId("5");

    assert.equal(result, 5);
});

test("Reject an invalid station ID", () => {
    const result = parseStationId("abc");

    assert.equal(result, null);
});

test("Reject a negative station ID", () => {
    const result = parseStationId("-5");

    assert.equal(result, null);
});
test("Reject zero as a station ID", () => {
    const result = parseStationId("0");
    assert.equal(result, null);
});

test("Reject a decimal station ID", () => {
    const result = parseStationId("1.5");
    assert.equal(result, null);
});