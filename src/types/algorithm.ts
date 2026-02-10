import { PickingOrderItem } from "./output.js";

export interface OptimizePickingResult {
    pickingOrder: PickingOrderItem[];
    distance: number;
}
