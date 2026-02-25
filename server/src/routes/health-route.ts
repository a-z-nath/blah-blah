import { Router } from "express";
import { healthCheckHandler } from "../controller/health-controller.js";

const router = Router();

router.get("/health", healthCheckHandler);

export default router;
