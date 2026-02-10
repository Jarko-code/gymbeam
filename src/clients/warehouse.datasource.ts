import { WarehousePosition } from "../types/warehouse.js";

export interface WarehouseDataSource {
    getPositionsByProductId(productId: string): Promise<WarehousePosition[]>;
}
