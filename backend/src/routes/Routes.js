import express from 'express'

import { getStates,getDistricts,getSubDistricts,getVillages,search,autoComplete } from '../controllers/locationController.js'
import {logApi, verifyApiAccess} from '../middleware/authMiddlewares.js'
import {  rateLimiter } from '../middleware/rateLimit.js';
import { apiLogger } from '../middleware/logger.js';
import { approveUser, getApiLogs, getEndpointUsage, getHourlyUsage, getRequestsTrend, getResponseTimeTrend, getTopStates, getUsageTrend, getUserPlanDistribution } from '../controllers/adminControllers.js';
import { verifyJWT } from '../middleware/auth.js';
import { verifyAdmin } from '../middleware/verifyAdmin.js';
import { createApiKey, getAccess, getUsage, getUserKeys, regenerateSecret, revokeKey, updateAccess } from '../controllers/authControllers.js';

const router = express.Router();
router.get("/",getStates,getDistricts,getSubDistricts,getVillages,search,createApiKey)
router.get("/states",getStates) //verifyApiAccess
router.get("/districts", getDistricts) 
router.get("/subdistricts", getSubDistricts)//verifyApiAccess
router.get("/villages", getVillages) //verifyApiAccess

router.get("/states/:id/districts",getDistricts)
router.get("/districts/:id/subdistricts",getSubDistricts)
router.get("/subdistricts/:id/villages",getVillages)
router.post("/create-key", verifyJWT, createApiKey);
router.get("/admin/villages", verifyApiAccess, rateLimiter,getVillages);
router.get("/search",verifyApiAccess,rateLimiter,apiLogger,search)
router.get("/autocomplete",verifyApiAccess,autoComplete)
router.get("/requests-trend", getRequestsTrend);
router.get("/response-time",  getResponseTimeTrend);
router.get("/endpoint-usage",  getEndpointUsage);
router.get("/hourly-usage",  getHourlyUsage);
router.get("/user-plans", getUserPlanDistribution);
router.get("/logs", verifyJWT, getApiLogs);
router.get("/top-states", getTopStates);
router.get("/keys", verifyJWT, getUserKeys);
router.delete("/key/:id", verifyJWT, revokeKey);
router.post("/key/:id/regenerate", verifyJWT, regenerateSecret);
router.get("/usage", verifyJWT, getUsage);
router.get("/usage-trend", verifyJWT, getUsageTrend);
router.put("/access", verifyJWT, updateAccess);
router.get("/access", verifyJWT, getAccess);
router.get("/me", verifyJWT, async (req, res) => {
  res.json({
    success: true,
    data: req.user, // from JWT middleware
  });
});
export default router;