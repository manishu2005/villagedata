import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt'
const prisma = new PrismaClient();


export const verifyApiAccess = async(req,res,next)=>{
    const apiKey = req.headers["x-api-key"];
    const apiSecret = req.headers["x-api-secret"];

    if(!apiKey || !apiSecret){
        return res.status(401).json({
            success:false,
            message:"INVALID_API_KEY",
        });
    }
    const key = await prisma.apiKey.findUnique({
        where:{apiKey},
        include:{user:true},
    })
  
    if (!key) {
    return res.status(403).json({
      success: false,
      message: "ACCESS_DENIED",
    });
  }
    const valid = await bcrypt.compare(apiSecret,key.apiSecret);

    
    if(!key){
        return res.status(403).json({
            success:false,
            message:"ACCESS_DENIED",
        })
    }
    
    if(!valid){
        return res.status(403).json({
            success:false,
            message:"ACCESS_DENIED",
        })
    }
    
      if (key.user.status !== "ACTIVE") {
        return res.status(403).json({
            success: false,
            message: "USER_NOT_APPROVED",
        });
    }
    req.user = { id: key.userId };
    await prisma.apiKey.update({
  where: { apiKey },
  data: { lastUsed: new Date() },
});

    
    next();
}


export const logApi = async (req, res, next) => {
  const start = Date.now();

  res.on("finish", async () => {
    try {
      await prisma.apiLog.create({
        data: {
          apiKey: req.headers["x-api-key"] || "unknown",
          userId: req.user?.id || 0,
          endpoint: req.originalUrl,
          method: req.method,
          statusCode: res.statusCode,
          responseTime: Date.now() - start,
          ip: req.ip,
        },
      });
    } catch (err) {
      console.error("Log failed", err);
    }
  });

  next();
};