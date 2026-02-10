import { WarehouseClient } from "../clients/warehouse.client.js";

const client = new WarehouseClient();
const positions = await client.getPositionsByProductId("product-1");

console.log(positions.slice(0, 2));
