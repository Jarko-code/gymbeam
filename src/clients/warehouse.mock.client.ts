import { WarehouseDataSource } from "./warehouse.datasource.js";
import { WarehousePosition } from "../types/warehouse.js";

export class WarehouseMockClient implements WarehouseDataSource {
    async getPositionsByProductId(
        productId: string,
    ): Promise<WarehousePosition[]> {
        if (productId === "product-1") {
            return [
                {
                    positionId: "position-31",
                    productId: "product-1",
                    x: 3,
                    y: 1,
                    z: 0,
                    quantity: 13,
                },
                {
                    positionId: "position-449",
                    productId: "product-1",
                    x: 87,
                    y: 7,
                    z: 100,
                    quantity: 4,
                },
            ];
        }

        if (productId === "product-2") {
            return [
                {
                    positionId: "position-210",
                    productId: "product-2",
                    x: 6,
                    y: 2,
                    z: 0,
                    quantity: 5,
                },
            ];
        }

        if (productId === "product-3") {
            return [
                {
                    positionId: "position-333",
                    productId: "product-3",
                    x: 10,
                    y: 4,
                    z: 0,
                    quantity: 8,
                },
            ];
        }

        return [];
    }
}
