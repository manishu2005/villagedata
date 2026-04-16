const {PrismaClient} = require("@prisma/client")
const prisma = new PrismaClient();

async function checkCounts() {
    const stateCount = await prisma.state.count();
    const districtCount = await prisma.district.count();
    const subDistrictCount = await prisma.subDistrict.count();
    const villageCount = await prisma.village.count();

    console.log("States",stateCount)
    console.log("district",districtCount)
    console.log("subDistrict",subDistrictCount)
    console.log("village",villageCount)


}

checkCounts().catch(console.error).finally(()=>prisma.$disconnect());