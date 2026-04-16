import { PrismaClient } from "@prisma/client";
import { PLAN_LIMITS } from "../utils/planConfig.js";
import bcrypt from "bcrypt"
import { redis } from "../utils/redisClient.js";
import { generateApiSecret, generateKey } from "../utils/generateKey.js";
import { autoSuspend } from "./usageMonitor.js";
import { checkUsageAlerts } from "../services/alertService.js";
const prisma = new PrismaClient()

export const rateLimiter = async (req, res, next) => {
  try {
    const apiKey = req.headers["x-api-key"];
       const cacheKey = `keyinfo:${apiKey}`;
           let keyData = await redis.get(cacheKey);
    if (!apiKey) return res.status(401).json({ message: "API_KEY_REQUIRED" });

    if (!keyData) {
      const dbKey = await prisma.apiKey.findUnique({
        where: { apiKey },
        include: { user: true }
      });

      if (!dbKey || dbKey.status !== "ACTIVE" || dbKey.user.status === "SUSPENDED") {
        return res.status(401).json({ message: "KEY_INACTIVE_OR_USER_SUSPENDED" });
      }

      keyData = JSON.stringify({ 
        plan: dbKey.user.plan, 
        userId: dbKey.userId,
        customDaily: dbKey.user.customDailyLimit,
        tempLimit: dbKey.user.tempLimit,
        tempExpiry: dbKey.user.tempLimitExpiry
      });
      await redis.set(cacheKey, keyData, { ex: 300 });
    }
let info;

try {
  info = typeof keyData === "string" ? JSON.parse(keyData) : keyData;
} catch (err) {
  console.log("Invalid cache, resetting...");
  await redis.del(cacheKey);

  return res.status(500).json({
    message: "CACHE_CORRUPTED"
  });
}
    const limits = { ...(PLAN_LIMITS[info.plan] || PLAN_LIMITS.FREE) };

    if (info.customDaily) limits.daily = info.customDaily;
    if (info.tempLimit && info.tempExpiry && new Date() < new Date(info.tempExpiry)) {
      limits.daily += info.tempLimit;
    }
      const now = Date.now();
    const today = new Date().toISOString().split("T")[0];
    const burstKey = `burst:${apiKey}`;
    const dailyKey = `daily:${apiKey}:${today}`;
        // ⚡️ PERFORMANCE: Use Redis Pipeline to send all commands at once
    const pipeline = redis.pipeline();
    pipeline.zremrangebyscore(burstKey, 0, now - 60000); // Clear old logs
    pipeline.zcard(burstKey); // Get current burst count
    pipeline.incr(dailyKey); // Increment daily count
     const results = await pipeline.exec();

   const burstCount = results[1]?.[1] || 0;
const dailyCount = results[2]?.[1] || 0;

const result = await checkUsageAlerts({
  user: { id: info.userId },
  usage: dailyCount,
  limit: limits.daily,
});

if (result?.block) {
  return res.status(429).json({
    message: "LIMIT_EXCEEDED",
  });
}

// attach dashboard alert
if (result?.dashboardAlert) {
  res.setHeader("X-Usage-Warning", result.dashboardAlert);
}
  
   

    // 🚨 Check Burst Limit (X-RateLimit-Burst)
    if (burstCount >= limits.burst) {
      return res.status(429).json({ message: "BURST_LIMIT_EXCEEDED" });
    }

    // 🚨 Check Daily Limit
   if (dailyCount > limits.daily) {
        // Trigger background suspension so it doesn't block the response
        autoSuspend(apiKey, dailyCount, limits.daily); 
        return res.status(429).json({ message: "LIMIT_EXCEEDED_ACCOUNT_SUSPENDED" });
    }

    // Add current request to burst log
   await redis.zadd(burstKey, {
  score: now,
  member: `${now}-${Math.random()}`
});
    await redis.expire(burstKey, 60);

    // ✅ Set Headers (Requirement 8.5)
    const reset = new Date();
    reset.setHours(24, 0, 0, 0);
    const resetTimestamp = Math.floor(reset.getTime() / 1000); // Standard Unix Timestamp

    res.setHeader("X-RateLimit-Limit", limits.daily);
    res.setHeader("X-RateLimit-Remaining", Math.max(0, limits.daily - dailyCount));
    res.setHeader("X-RateLimit-Reset", resetTimestamp);

    next();
  } catch (error) {
    console.error("Rate Limiter Error:", error);
    return res.status(500).json({ message: "LIMITER_FAULT" });
  }
};
export const createKey = async(req,res)=>{
  try {
    const userId =req.user.id;
    
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
if (user.status !== "ACTIVE") {
    return res.status(403).json({ 
      message: "Your account is still pending approval. You cannot generate keys yet." 
    });
  }
    const count = await prisma.apiKey.count({
        where:{userId, status:"ACTIVE"},
    })

    if(count >=5){
        return res.status(400).json({
            success:false,
            message:"MAX KEY REACHED",

        });
    }

    const apiKey = generateKey();
    const apiSecret = generateApiSecret();

    const hashed = await bcrypt.hash(apiSecret,10);

    await prisma.apiKey.create({
        data:{
            name:req.body.name,
            apiKey,
            apiSecret:hashed,
            userId,
        },
    });

    res.json({
        success:true,
        apiKey,
        apiSecret,
    })
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Create key failed" });
  }
    
}



export const grantTemporaryLimit = async (req, res) => {
  const { userId, extraLimit, expiresAt } = req.body;

  await prisma.user.update({
    where: { id: userId },
    data: {
      tempLimit: extraLimit,
      tempLimitExpiry: new Date(expiresAt),
    },
  });

  res.json({ success: true });
};

export const setCustomLimit = async (req, res) => {
  const { userId, dailyLimit, burstLimit } = req.body;

  await prisma.user.update({
    where: { id: userId },
    data: {
      customDailyLimit: dailyLimit,
      customBurstLimit: burstLimit,
    },
  });

  res.json({ success: true });
};

export const getHighUsageUsers = async (req, res) => {
  // Querying for users who have used > 80% of their daily quota
  const usageRecords = await prisma.apiUsage.findMany({
    where: {
      date: { gte: new Date(new Date().setHours(0,0,0,0)) }
    },
    include: { user: true }
  });

  const approaching = usageRecords.filter(record => {
    const plan = PLAN_LIMITS[record.user.plan];
    const limit = record.user.customDailyLimit || plan.daily;
    return record.count >= (limit * 0.8); // 80% threshold
  });

  res.json(approaching);
};