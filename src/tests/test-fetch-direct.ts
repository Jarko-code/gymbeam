import { config } from "../config/env.js";

const { baseUrl, apiKey } = config.warehouseApi;

const response = await fetch(baseUrl, {
    method: "GET",
    headers: {
        "x-api-key": apiKey,
        accept: "application/json",
    },
});

if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP ${response.status}: ${text}`);
}

const data = await response.json();
console.log(data);
