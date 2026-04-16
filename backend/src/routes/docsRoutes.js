

import express from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "../docs/Swagger.js";

const router = express.Router();

router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default router;