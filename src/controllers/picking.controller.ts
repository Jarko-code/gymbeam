import { Request, Response, NextFunction } from "express";
import { PickingService } from "../services/picking.service.js";
import { WarehouseMockClient } from "../clients/warehouse.mock.client.js";
import { PickingInput } from "../types/input.js";

const pickingService = new PickingService(new WarehouseMockClient());

export async function optimizePicking(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    try {
        const input = req.body as PickingInput;

        const result = await pickingService.optimizePicking(input);

        res.json(result);
    } catch (err) {
        next(err);
    }
}
