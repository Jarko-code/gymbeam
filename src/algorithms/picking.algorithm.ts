import { WarehousePosition } from "../types/warehouse.js";
import { StartingPosition } from "../types/input.js";
import { PickingOrderItem } from "../types/output.js";
import { OptimizePickingResult } from "../types/algorithm.js";
import { calculateDistance3D } from "../utils/distance.util.js";

export function optimizePickingAlgorithm(
    startingPosition: StartingPosition,
    positionsByProduct: Map<string, WarehousePosition[]>,
): OptimizePickingResult {
    const remainingProducts = new Map(positionsByProduct);
    const pickingOrder: PickingOrderItem[] = [];

    let currentPosition = startingPosition;
    let totalDistance = 0;

    while (remainingProducts.size > 0) {
        let bestProductId: string | null = null;
        let bestPosition: WarehousePosition | null = null;
        let shortestDistance = Infinity;

        for (const [productId, positions] of remainingProducts.entries()) {
            for (const position of positions) {
                const distance = calculateDistance3D(currentPosition, position);

                if (distance < shortestDistance) {
                    shortestDistance = distance;
                    bestProductId = productId;
                    bestPosition = position;
                }
            }
        }

        if (!bestProductId || !bestPosition) {
            throw new Error("Failed to find next picking position");
        }

        pickingOrder.push({
            productId: bestProductId,
            positionId: bestPosition.positionId,
        });

        totalDistance += shortestDistance;

        currentPosition = {
            x: bestPosition.x,
            y: bestPosition.y,
            z: bestPosition.z,
        };

        remainingProducts.delete(bestProductId);
    }

    return {
        pickingOrder,
        distance: Math.round(totalDistance),
    };
}
