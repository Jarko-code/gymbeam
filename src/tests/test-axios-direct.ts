import axios from "axios";
import { config } from "../config/env.js";

const { baseUrl, apiKey } = config.warehouseApi;

const response = await axios.get(baseUrl, {
    headers: {
        "x-api-key": apiKey,
    },
});

console.log(response.data);
