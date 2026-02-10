import axios, { AxiosInstance } from "axios";
import { WarehousePosition } from "../types/warehouse.js";
import { config } from "../config/env.js";

const { baseUrl, apiKey } = config.warehouseApi;

export class WarehouseClient {
    private readonly http: AxiosInstance;

    constructor() {
        this.http = axios.create({
            baseURL: baseUrl,
            headers: {
                "x-api-key": apiKey,
            },
            timeout: 5000,
        });
    }

    async getPositionsByProductId(
        productId: string,
    ): Promise<WarehousePosition[]> {
        const response = await this.http.get<WarehousePosition[]>(
            `/products/${productId}/positions`,
        );

        return response.data;
    }
}
