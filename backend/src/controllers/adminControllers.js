import { PrismaClient } from "@prisma/client";
import {Resend} from 'resend'
import { approvalEmail } from "../utils/emailTemplates.js";
const resend = new Resend("re_f7FrN35y_7crJZqQGjjE8MRMpHiUkcXPJ")

const prisma = new PrismaClient() 
export const approveUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "INVALID_USER_ID"
      });
    }

    const user = await prisma.user.update({
      where: { id },
      data: { status: "ACTIVE" }
    });

    try {
      await resend.emails.send({
        from: 'Village Datasets <noreply@villagedata.com>',
        to: user.email,
        subject: 'Your Account has been Approved',
        html: approvalEmail(user.bussinessName),
      });
    } catch (emailError) {
      console.log("Email failed:", emailError.message);
    }

    res.status(200).json({
      success: true,
      message: "User approved and email attempted",
    });

  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      success: false,
      message: "Error approving user",
    });
  }
};
export const rejectUser = async (req, res) => {
    try {
        // Use req.params.id to get the '1' from the URL
        const { id } = req.params; 
        const { reason } = req.body; // Reason can still come from body if provided

        await prisma.user.update({
            // Ensure id is parsed as an Integer if your DB uses Int IDs
            where: { id: parseInt(id) }, 
            data: { status: "REJECTED" },
        });

        await resend.emails.send({
      from: 'Village Datasets <onboarding@resend.dev>',
      to: user.email,
      subject: 'Update regarding your account request',
      html: rejectionEmail(user.bussinessName, reason),
    });
        res.json({
            success: true,
            message: "User rejected successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getRequestsTrend = async (req, res) => {
  console.log("userequest trend", res.data);
  const logs = await prisma.apiLog.findMany({
    select: {
      createdAt: true,
    },
  });

  // 🧠 Group manually by date
  const grouped = {};

  logs.forEach((log) => {
    const date = log.createdAt.toISOString().split("T")[0]; // YYYY-MM-DD

    if (!grouped[date]) {
      grouped[date] = 0;
    }

    grouped[date]++;
  });

  // Convert to array
  const result = Object.keys(grouped).map((date) => ({
    date,
    count: grouped[date],
  }));

  res.json({
    success: true,
    data: result,
  });
};
export const getResponseTimeTrend = async (req, res) => {
  try {
    const data = await prisma.$queryRaw`
      SELECT 
        DATE_TRUNC('hour', "createdAt") as time,
        PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY "responseTime") as p95,
        PERCENTILE_CONT(0.99) WITHIN GROUP (ORDER BY "responseTime") as p99
      FROM "ApiLog"
      WHERE "createdAt" >= NOW() - INTERVAL '24 hours'
      GROUP BY time
      ORDER BY time ASC;
    `;

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching response time trend",
    });
  }
};

export const getEndpointUsage = async (req, res) => {
  try {
    const data = await prisma.$queryRaw`
  SELECT 
    SPLIT_PART(endpoint, '?', 1) as endpoint,
    COUNT(*) FILTER (WHERE "statusCode" BETWEEN 200 AND 299) as success,
    COUNT(*) FILTER (WHERE "statusCode" >= 400) as error
  FROM "ApiLog"
  WHERE "createdAt" >= NOW() - INTERVAL '24 hours'
  GROUP BY endpoint
  ORDER BY COUNT(*) DESC;
`;

    // Convert BigInt values to regular Numbers for JSON serialization
    const serializedData = data.map(item => ({
      ...item,
      success: Number(item.success),
      error: Number(item.error)
    }));

    res.json({
      success: true,
      count: serializedData.length, // Added per section 6.3 of doc
      data: serializedData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching endpoint usage",
    });
  }
};

export const getHourlyUsage = async (req, res) => {
  try {
    const data = await prisma.$queryRaw`
      SELECT 
        DATE_TRUNC('day', "createdAt") as day,
        EXTRACT(HOUR FROM "createdAt") as hour,
        COUNT(*) as count
      FROM "ApiLog"
      WHERE "createdAt" >= NOW() - INTERVAL '7 days'
      GROUP BY day, hour
      ORDER BY day, hour;
    `;

    // build matrix (7 days × 24 hours)
    const days = {};
    
    data.forEach(item => {
      const day = item.day.toISOString().split("T")[0];
      if (!days[day]) {
        days[day] = Array(24).fill(0);
      }
      days[day][Number(item.hour)] = Number(item.count);
    });

    const result = Object.entries(days).map(([day, hours]) => ({
      day,
      hours
    }));

    res.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching heatmap data",
    });
  }
};

export const getUserPlanDistribution = async (req, res) => {
  try {
    const distribution = await prisma.user.groupBy({
      by: ["plan"],
      _count: {
        plan: true,
      },
    });

    // Format for frontend: { name: "FREE", value: 120 }
    const formattedData = distribution.map((item) => ({
      name: item.plan || "N/A",
      value: item._count.plan,
    }));

    res.json({
      success: true,
      data: formattedData,
    });
  } catch (err) {
    console.error("Plan Distribution Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch plan distribution",
    });
  }
};

export const getApiLogs = async (req, res) => {
  const { startDate, endDate, status } = req.query;

  const logs = await prisma.apiLog.findMany({
    where: {
      ...(status && { statusCode: Number(status) }),
      ...(startDate && {
        createdAt: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      }),
    },
    take: 100,
    orderBy: { createdAt: "desc" },
  });

  res.json({
    success: true,
    data: logs,
  });
};

export const getAllUsers = async (req, res) => {
  try {
    const { status, plan, search } = req.query;

  

    const users = await prisma.user.findMany({
      where: {
        AND: [
          status ? { status: status.toUpperCase() } : {},

          plan && plan !== "" ? { plan: plan.toUpperCase() } : {},

           search && search.trim() !== "" 
            ? {
                OR: [
                  {
                    email: {
                      contains: search,
                      mode: "insensitive",
                    },
                  },
                  {
                    bussinessName: { //  IMPORTANT
                      contains: search,
                      mode: "insensitive",
                    },
                  },
                  {
                    phone: {
                      contains: search,
                    },
                  },
                ],
              }
            : {},
        ],
      },
      orderBy: { createdAt: "desc" },
    });


    res.json({
      success: true,
      count: users.length,
      data: users,
    });

  } catch (err) {
    console.error(" ERROR:", err.message); // 👈 YOU WILL SEE REAL ERROR
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const suspendUser = async (req, res) => {
  const id = parseInt(req.params.id);

  await prisma.user.update({
    where: { id },
    data: { status: "SUSPENDED" },
  });

  res.json({ success: true, message: "USER_SUSPENDED" });
};

export const deleteUser = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.$transaction(async (tx) => {
      // 1. Delete all API keys belonging to this user first
      await tx.apiKey.deleteMany({
        where: { userId: id },
      });

      // 2. Now delete the user
      await tx.user.delete({
        where: { id },
      });
    });

    res.json({ success: true, message: "USER_AND_KEYS_DELETED" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "DELETE_FAILED" });
  }
};

export const getTopStates = async (req, res) => {
  try {
    const statesWithCounts = await prisma.state.findMany({
      select: {
        name: true,
        _count: {
          select: {
            districts: {
              // This is complex because Prisma _count doesn't nest deeply easily
            }
          }
        }
      }
    });

    
    const result = await prisma.$queryRaw`
      SELECT s.name as state, COUNT(v.id)::int as count
      FROM "State" s
      JOIN "District" d ON d."stateId" = s.id
      JOIN "SubDistrict" sd ON sd."districtId" = d.id
      JOIN "Village" v ON v."subdistrictId" = sd.id
      GROUP BY s.name
      ORDER BY count DESC
      LIMIT 10
    `;

    res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        _count: {
          select: { apiLogs: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = users.map(u => ({
      id: u.id,
      email: u.email,
      bussinessName: u.bussinessName,
      plan: u.plan,
      status: u.status,
      requestCount: u._count.apiLogs,
      createdAt: u.createdAt,
      lastActive: u.lastActive,
    }));

    res.json({
      success: true,
      data: formatted,
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

export const getPendingUsers = async (req, res) => {
  const { search } = req.query;

  const users = await prisma.user.findMany({
    where: {
      status: "PENDING",
      ...(search && {
        OR: [
          { email: { contains: search, mode: "insensitive" } },
          { bussinessName: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({
    success: true,
    count: users.length,
    data: users,
  });
};

export const getLogs = async (req, res) => {
  try {
    const { userId, endpoint, status, from, to } = req.query;

    const where = {};

    if (userId) where.userId = Number(userId);
    if (endpoint) where.endpoint = { contains: endpoint };
    if (status) where.statusCode = Number(status);

    if (from && to) {
      where.createdAt = {
        gte: new Date(from),
        lte: new Date(to),
      };
    }

    const logs = await prisma.apiLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    res.json({
      success: true,
      count: logs.length,
      data: logs,
    });

  } catch (err) {
    console.error("LOG ERROR:", err);
    res.status(500).json({ success: false });
  }
};

export const getUsageTrend = async (req, res) => {
  try {
    const userId = req.user.id;

    const data = await prisma.apiLog.groupBy({
      by: ["createdAt"],
      where: {
        userId,
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
      _count: true,
    });

    // format
    const formatted = data.map((d) => ({
      day: new Date(d.createdAt).toLocaleDateString("en-US", {
        weekday: "short",
      }),
      requests: d._count,
    }));

    res.json({
      success: true,
      data: formatted,
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};