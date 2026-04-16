import { PrismaClient } from "@prisma/client";
import { success, error } from "../utils/response.js";

const prisma = new PrismaClient();

export const getStates = async (req, res) => {
  try {
    const states = await prisma.state.findMany({
      orderBy: { name: "asc" },
    });
    return success(res, states,req);
  } catch (err) {
    console.log(err.message);
    return error(res, "get states error");
  }
};

export const getDistricts = async (req, res) => {
  try {
const stateId = req.params.id ? Number(req.params.id) : null;
    const district = await prisma.district.findMany({
      // If stateId exists, filter by it. If not, get ALL districts.
      where: stateId ? { stateId } : {}, 
      orderBy: { name: "asc" },
    });
    return success(res, district, req);
  } catch (err) {
    console.log(err.message);
    return error(res, "get district error");
  }
};

export const getSubDistricts = async (req, res) => {
  try {
    const districtId =  req.params.id ? Number(req.params.id) : null;
    const subDistrict = await prisma.subDistrict.findMany({
      where: districtId ? { districtId }:{},
      orderBy: { name: "asc" },
    });
    return success(res, subDistrict,req);
  } catch (err) {
    console.log(err.message);
    return error(res, "get subDistrict error");
  }
};

export const getVillages = async (req, res) => {
  try {
    // 1. Extract and Parse Parameters
    // We use req.params.id for the specific "GET /subdistricts/:id/villages" route
    // and req.query for the "GET /admin/villages" filterable list
    const paramId = req.params.id ? Number(req.params.id) : null;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 500;
    const skip = (page - 1) * limit;

    const { stateId, districtId, subdistrictId, search } = req.query;

    // 2. Build the "Where" clause (Section 8.4 Requirements)
    // This allows filtering by State, District, or Sub-District hierarchy
    const where = {
      // If a specific subdistrict ID is in the URL, use it, otherwise use query filters
      subdistrictId: paramId ? paramId : (subdistrictId ? Number(subdistrictId) : undefined),
      name: search ? { contains: search, mode: 'insensitive' } : undefined,
      
      // Deep nesting filters for the Sidebar/Dropdowns
      subdistrict: (stateId || districtId) ? {
        district: {
          id: districtId ? Number(districtId) : undefined,
          stateId: stateId && !isNaN(stateId) ? Number(stateId) : undefined,
        }
      } : undefined
    };

    // 3. Execute Transaction (Section 7.3: Performance Requirement)
    // Running count and findMany in a transaction is faster and keeps data in sync
    const [total, villages] = await prisma.$transaction([
      prisma.village.count({ where }),
      prisma.village.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: "asc" },
        // Section 8.4: Column display requires data from State and District names
        include: {
          subdistrict: {
            include: {
              district: {
                include: {
                  state: true
                }
              }
            }
          }
        }
      })
    ]);

    // 4. Standard Response Format (Section 6.3)
    res.json({
      success: true,
      total,
      count: villages.length,
      data: villages, // Front-end uses data.data
      meta: {
        page,
        totalPages: Math.ceil(total / limit),
      }
    });

  } catch (err) {
    console.error("Village Fetch Error:", err.message);
    res.status(500).json({ 
      success: false, 
      error: "INTERNAL_ERROR",
      message: "Failed to fetch village master list" 
    });
  }
};

// backend/controllers/villageController.js
export const getTotalVillages = async (req, res) => {
  try {
    const count = await prisma.village.count(); // 👈 This is very fast
    res.json({ total: count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const search = async (req, res) => {
  try {
    const { q, state, district, subDistrict, limit = 20 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        message: "INVALID_QUERY",
      });
    }

    const where = {
        name:{
            contains:q,
            mode:"insensitive",
        },
    };

    if(subDistrict){
        where.subdistrictId = Number(subDistrict);
    }
    if(district) {
        where.subdistrict=
        {districtId:Number(district),

        };
    };
    if(state){
        where.subdistrict={
            district:{
                stateId:Number(state),
            },
        };
    }
    const villages = await prisma.village.findMany({
      where,
      take: Number(limit),
      include: {
        subdistrict: {
          include: {
            district: {
              include: {
                state: true,
              },
            },
          },
        },
      },
    });

    const formatted = villages.map(v=>({
        value:v.id,
        label:v.name,
        fullAdress:`${v.name},${v.subdistrict.name}, ${v.subdistrict.district.name}, ${v.subdistrict.district.state.name}, India`,
    }))
    return success(res, formatted,req);
  } catch (err) {
    console.log(err.message);
    return error(res, "get search error");
  }
};

//later add search feature for state, district, subdistrict
export const autoComplete = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) return success(res, []);

    const villages = await prisma.village.findMany({
      where: {
        name: {
          startsWith: q,
          mode: "insensitive",
        },
      },
      include: {
        subdistrict: {
          include: {
            district: {
              include: {
                state: true,
              },
            },
          },
        },
      },
      take: 10,
    });

    const result = villages.map((v) => ({
      value: v.id,
      label: v.name,
      fullAdress: `${v.name}, ${v.subdistrict.name}, ${v.subdistrict.district.name}, ${v.subdistrict.district.state.name}`,
    }));
    return success(res, result, req);
  } catch (err) {
    console.log(err.message);
    return error(res, "get autoComplete error");
  }
};
