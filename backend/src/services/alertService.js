import { sendEmail } from "../utils/mailer.js";
import { redis } from "../utils/redisClient.js";

export const checkUsageAlerts = async ({ user, usage, limit, apiKey }) => {
  const percent = (usage / limit) * 100;
  const today = new Date().toISOString().split("T")[0];
  
  // Cache keys to prevent duplicate emails
  const alert80Key = `alert:80:${apiKey}:${today}`;
  const alert95Key = `alert:95:${apiKey}:${today}`;

  //  80% ALERT (Email Only)
  if (percent >= 80 && percent < 95) {
    const alreadySent = await redis.get(alert80Key);
    if (!alreadySent) {
      await sendEmail(user.email, `⚠️ Usage Alert: You have reached 80% of your daily limit (${usage}/${limit}).`);
      await redis.set(alert80Key, "true", "EX", 86400); // Mark as sent for 24h
    }
  }

  //  95% ALERT (Email + Dashboard Warning)
  if (percent >= 95 && percent < 100) {
    const alreadySent = await redis.get(alert95Key);
    if (!alreadySent) {
      await sendEmail(user.email, `🚨 Critical Alert: You have reached 95% of your daily limit. API access will be throttled soon.`);
      await redis.set(alert95Key, "true", "EX", 86400);
    }
    return { dashboardAlert: "Critical: 95% of daily limit reached." };
  }

  //  100% LIMIT EXCEEDED
  if (percent >= 100) {
    return { block: true, dashboardAlert: "Account Locked: Daily request limit exceeded." };
  }

  return null;
};