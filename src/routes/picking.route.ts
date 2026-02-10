import { Router } from "express";
import { optimizePicking } from "../controllers/picking.controller.js";

const router = Router();

router.post("/optimize", optimizePicking);

export default router;
