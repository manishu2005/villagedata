const fs = require("fs");
const csv = require("csv-parser");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const readCSV = (filePath) => {
    return new Promise((resolve) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results));
    });
};

async function main() {
    console.log("Starting data insert...");

    const states = await readCSV("states.csv");

    for (const s of states) {
        const code = parseInt(s.state_code);
        if (!s.state_name || isNaN(code) || code === 0) continue;
        if (/^\d+(\.\d+)?$/.test(s.state_name)) continue; 

        await prisma.state.upsert({
            where: { code: String(code) },
            update: { name: s.state_name },
            create: {
                code: String(code),
                name: s.state_name,
            },
        });
    }
    console.log("States inserted");

    // Build stateMap: code -> id
    const allStates = await prisma.state.findMany();
    const stateMap = {};
    allStates.forEach((s) => (stateMap[s.code] = s.id));

    // ─── DISTRICTS ────────────────────────────────────────────────────────────
    const districts = await readCSV("districts.csv");

    for (const d of districts) {
        const code = parseInt(d.district_code);
        const stateCode = parseInt(d.state_code);

        if (isNaN(code) || isNaN(stateCode) || code === 0 || stateCode === 0) continue;
        if (!d.district_name || /^\d+(\.\d+)?$/.test(d.district_name)) continue;

        const stateId = stateMap[String(stateCode)];
        if (!stateId) {
            console.log("Missing stateId for state_code:", stateCode);
            continue;
        }

        await prisma.district.upsert({
            where: {
                code_stateId: {
                    code: String(code),
                    stateId,
                },
            },
            update: { name: d.district_name },
            create: {
                code: String(code),
                name: d.district_name,
                stateId,
            },
        });
    }
    console.log("Districts inserted");

    // Build two district maps:
    //   districtMap:        "stateId-districtCode" -> districtId   (for villages)
    //   districtByCodeMap:  "districtCode"          -> districtId   (for subdistricts, no state_code in CSV)
    const allDistricts = await prisma.district.findMany();
    const districtMap = {};        // keyed by stateId-code
    const districtByCodeMap = {};  // keyed by code alone

    allDistricts.forEach((d) => {
        districtMap[`${d.stateId}-${d.code}`] = d.id;
        // If multiple states share the same district code the last one wins,
        // but subdistrict CSV has no state_code so this is the best we can do.
        // In practice census district codes are unique across states.
        districtByCodeMap[d.code] = { districtId: d.id, stateId: d.stateId };
    });

    // ─── SUBDISTRICTS ─────────────────────────────────────────────────────────
    // NOTE: subdistricts.csv has NO state_code column:
    //   subdistrict_code, subdistrict_name, district_code
    // So we look up districtId directly from districtByCodeMap.

    const subdistricts = await readCSV("subdistricts.csv");
   let subBatch = [];
    for (const sd of subdistricts) {
        const code = parseInt(sd.subdistrict_code);
        const districtCode = parseInt(sd.district_code);

        // Skip placeholder / header rows (code 0 or 99999)
        if (isNaN(code) || isNaN(districtCode)) continue;
        if (code === 0 || code === 99999) continue;
        if (districtCode === 0) continue;
        if (!sd.subdistrict_name || /^\d+(\.\d+)?$/.test(sd.subdistrict_name)) continue;

        const districtInfo = districtByCodeMap[String(districtCode)];
        if (!districtInfo) {
            console.log("Missing district for district_code:", districtCode);
            continue;
        }

        const { districtId } = districtInfo;

     


  subBatch.push({
    code: String(code),
    name: sd.subdistrict_name,
    districtId,
  });

  if (subBatch.length === 500) {
    await prisma.subDistrict.createMany({
      data: subBatch,
      skipDuplicates: true,
    });
    subBatch = [];
  }
}

if (subBatch.length > 0) {
  await prisma.subDistrict.createMany({
    data: subBatch,
    skipDuplicates: true,
  });
}
    
    console.log("Subdistricts inserted");

    // Build subdistrictMap: "districtId-code" -> subdistrictId
    const allSubdistricts = await prisma.subDistrict.findMany();
    const subdistrictMap = {};
    allSubdistricts.forEach((sd) => {
        subdistrictMap[`${sd.districtId}-${sd.code}`] = sd.id;
    });

    // Also build a quick lookup: subdistrict code -> { subdistrictId, districtId }
    // Villages CSV has NO district_code or state_code — only subdistrict_code.
    const subdistrictByCodeMap = {};
    allSubdistricts.forEach((sd) => {
        subdistrictByCodeMap[sd.code] = { subdistrictId: sd.id, districtId: sd.districtId };
    });

    // ─── VILLAGES ─────────────────────────────────────────────────────────────
    // NOTE: villages.csv has NO state_code or district_code column:
    //   village_code, village_name, subdistrict_code
    // So we look up subdistrictId directly from subdistrictByCodeMap.

    const villages = await readCSV("villages.csv");

    let batch = [];
    let insertedCount = 0;

    for (let i = 0; i < villages.length; i++) {
        const v = villages[i];

        const code = parseInt(v.village_code);
        const subCode = parseInt(v.subdistrict_code);

        // Skip placeholder / header rows
        if (isNaN(code) || isNaN(subCode)) continue;
        if (code === 0 || code === 99999) continue;
        if (subCode === 0 || subCode === 99999) continue;
        if (!v.village_name || /^\d+(\.\d+)?$/.test(v.village_name)) continue;

        const subInfo = subdistrictByCodeMap[String(subCode)];
        if (!subInfo) {
            console.log("Missing subdistrict for subdistrict_code:", subCode);
            continue;
        }

        const { subdistrictId } = subInfo;

        batch.push({
            code: String(code),
            name: v.village_name,
            subdistrictId,
        });

        if (batch.length === 1000) {
            await prisma.village.createMany({
                data: batch,
                skipDuplicates: true,
            });
            insertedCount += batch.length;
            batch = [];
            console.log(`Inserted ${insertedCount} villages so far...`);
        }
    }

    // Insert remaining villages
    if (batch.length > 0) {
        await prisma.village.createMany({
            data: batch,
            skipDuplicates: true,
        });
        insertedCount += batch.length;
    }

    console.log(`Villages inserted (total: ${insertedCount})`);
}

main()
    .catch((e) => console.error(e))
    .finally(() => prisma.$disconnect());