import { PickingService } from "../services/picking.service.js";
import { WarehouseMockClient } from "../clients/warehouse.mock.client.js";

const service = new PickingService(new WarehouseMockClient());

const input = {
    products: ["product-1", "product-2", "product-3"],
    startingPosition: { x: 0, y: 0, z: 0 },
};

const result = await service.optimizePicking(input);

console.log("Picking order:");
console.log(result.pickingOrder);

console.log("Total distance:", result.distance);
