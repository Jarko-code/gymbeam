import { StartingPosition } from "../types/input.js";
import { WarehousePosition } from "../types/warehouse.js";

export function calculateDistance3D(
    from: StartingPosition,
    to: WarehousePosition,
): number {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
