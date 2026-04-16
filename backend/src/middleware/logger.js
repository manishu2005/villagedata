import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const apiLogger = async(req,res,next)=>{
    const start = Date.now();

    res.on("finish", async()=>{
        try {
            const responseTime = Date.now()-start;
            await prisma.apiLog.create({
                data:{
                    apiKey: req.headers["x-api-key"]||"unknown",
                    userId:req.apiUser?.userId||0,
                    endpoint:req.originalUrl,
                    method: req.method,
                    statusCode: res.statusCode,
                    responseTime,
                    ip: req.ip,
                },
            });
        } catch (error) {
            console.error("Logging error:", error.message);
        }
    });
    next();
}