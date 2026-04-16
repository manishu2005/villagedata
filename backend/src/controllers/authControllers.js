import { PrismaClient } from "@prisma/client";
import { generateKey,generateApiSecret } from "../utils/generateKey.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export const createApiKey = async (req, res) => {
  const userId = req.user.id; // from JWT middleware

  // generate
  const apiKey = generateKey();
  const apiSecret = generateApiSecret();

  // hash secret
  const hashedSecret = await bcrypt.hash(apiSecret, 10);

  // save in DB
  const data = await prisma.apiKey.create({
    data: {
      name: "Default Key",
      apiKey,
      apiSecret: hashedSecret,
      userId,
    },
  });

  res.json({
    success: true,
    apiKey: data.apiKey,
    apiSecret: apiSecret, // ⚠️ send ONLY once
  });
};

export const register = async(req,res)=>{
    const {email, password, bussinessName, phone, gstNumber} = req.body;
    if(email.includes("@gmail") || email.includes("@yahoo")){
        return res.status(400).json({
            success:false,
            message:"BUSSINESS_EMAIL_REQUIRED",
        });
    }
    if(password.length < 8){
        return res.status(400).json({
            success:false,
            message:"WEAK PASSWORD"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    await prisma.user.create({
        data:{
            email,
            password:hashedPassword,
            bussinessName,
            phone,
            gstNumber,
            status:"PENDING"

        }
    });
    const io = req.app.get("socketio");
        if (io) {
            io.to("admin-room").emit("new-user-registration", {
                id: newUser.id,
                email: newUser.email,
                bussinessName: newUser.bussinessName,
                timestamp: new Date()
            });
        }
    res.json({success:true,
        message:"Wait for admin approval"

    })
}

export const login = async(req,res)=>{
    const {email, password} = req.body;

    const user = await prisma.user.findUnique({
        where:{email},
    });

    if(!user){
        return res.status(401).json({
            success:false,
            message:"INVALID_USER",
        });
    }

    const valid = await bcrypt.compare(password, user.password);
    if(!valid){
        return res.status(401).json({
            success:false,
            message:"INVALID_PASSWORD"
        });
    }

    const token  = jwt.sign(
        {id:user.id, role:user.role},
        process.env.JWT_SECRET,
        {expiresIn:"24h"}
    )

    res.json({
        success:true,
        token,
        user: {
    id: user.id,
    name:user.bussinessName,
    role: user.role,
  },
    });

    if (user.status !== "ACTIVE") {
  return res.status(403).json({
    success: false,
    message: "ACCOUNT_NOT_APPROVED"
  });
}
};

export const getUserKeys = async (req, res) => {
  try {
    const userId = req.user.id;

    const keys = await prisma.apiKey.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, data: keys });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};
export const revokeKey = async(req,res)=>{
  try {
    const id = Number(req.params.id);

    await prisma.apiKey.update({
        where:{id},
        data:{status:"REVOKED"},

    })

    res.json({success:true});
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

export const regenerateSecret = async(req,res)=>{
    const id = Number(req.params.id);

    const newSecret = generateApiSecret();
    const hashed = await bcrypt.hash(newSecret,10);

    await prisma.apiKey.update({
        where:{id},
        data:{apiSecret:hashed},
    });

    res.json({
        success:true,
        apiSecret:newSecret,
    })
}

export const getUsage = async (req, res) => {
  try {
    const userId = req.user.id;

    // 🔥 Example logic (you can improve later)
    const totalRequestsToday = await prisma.apiLog.count({
      where: {
        userId,
        createdAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      },
    });

    const planLimit = 5000; // later dynamic

    res.json({
      success: true,
      data: {
        plan: "Free",
        used: totalRequestsToday,
        limit: planLimit,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};
export const getAccess = async (req, res) => {
  try {
    const userId = req.user.id;
  console.log(req.body)


    const access = await prisma.stateAccess.findMany({
      where: { userId },
      include: { state: true },
    });

    res.json({
      success: true,
      data: access.map((a) => a.stateId),
    });

  } catch (err) {
    console.error("GET ACCESS ERROR:", err); // 🔥 VERY IMPORTANT
    res.status(500).json({
      success: false,
      message: "ACCESS_FETCH_FAILED",
    });
  }
};

export const updateAccess = async (req, res) => {
  const userId = req.user.id;
  const { stateIds } = req.body;
  console.log(req.body)

   if (!stateIds || !Array.isArray(stateIds)) {
    return res.status(400).json({
      success: false,
      message: "INVALID_STATE_IDS",
    });
  }

  const validIds = stateIds.filter((id) => !isNaN(Number(id)));


  //  delete old access
  await prisma.stateAccess.deleteMany({
    where: { userId },
  });

  //  insert new access
  const data = validIds.map((id) => ({
    userId,
    stateId: Number(id),
  }));

  await prisma.stateAccess.createMany({
    data,
  });

  res.json({ success: true });
};