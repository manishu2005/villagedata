import express from "express";

import { changeUserPlan } from "../controllers/adminPlanController.js";
import { getHighUsageUsers, grantTemporaryLimit, setCustomLimit } from "../middleware/rateLimit.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";
import { verifyJWT } from "../middleware/auth.js";
import { approveUser, deleteUser, getAllUsers, getLogs, getPendingUsers, getUsers, rejectUser, suspendUser } from "../controllers/adminControllers.js";
import { logApi } from "../middleware/authMiddlewares.js";

const router = express.Router();

// 🔐 Protect all routes
// router.use(verifyJWT, verifyAdmin);

// Admin actions
router.post("/change-plan", changeUserPlan);
router.post("/temp-limit", grantTemporaryLimit);
router.post("/custom-limit", setCustomLimit);

router.get("/high-usage", getHighUsageUsers);

// User management
router.get("/users", getAllUsers);
router.patch("/users/:id/approve", approveUser);
router.patch("/users/:id/reject", rejectUser);
router.patch("/users/:id/suspend", suspendUser);
router.delete("/users/:id", deleteUser);
router.get("/users/pending", getPendingUsers);

router.get("/logs",logApi,getLogs)
export default router;