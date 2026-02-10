import { WarehouseDataSource } from "../clients/warehouse.datasource.js";
import { PickingInput } from "../types/input.js";
import { PickingOutput } from "../types/output.js";
import { WarehousePosition } from "../types/warehouse.js";
import { optimizePickingAlgorithm } from "../algorithms/picking.algorithm.js";

export class PickingService {
    constructor(private readonly warehouse: WarehouseDataSource) {}

    async optimizePicking(input: PickingInput): Promise<PickingOutput> {
        const positionsByProduct = new Map<string, WarehousePosition[]>();

        for (const productId of input.products) {
            const positions =
                await this.warehouse.getPositionsByProductId(productId);
            positionsByProduct.set(productId, positions);
        }

        const result = optimizePickingAlgorithm(
            input.startingPosition,
            positionsByProduct,
        );

        return result;
    }
}
