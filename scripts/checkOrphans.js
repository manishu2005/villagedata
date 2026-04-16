const {PrismaClient} = require("@prisma/client");
const prisma = new PrismaClient();

async function checkOrphans() {
    const orphanVillages = await prisma.village.findMany({
        where:{
            subdistrictId:null
        }
    });

    console.log("Orphan Villages",orphanVillages.length);

    const orphanSubDistricts = await prisma.subDistrict.findMany({
    where: {
      districtId: null
    }
  });

  console.log("Orphan SubDistricts:", orphanSubDistricts.length);

  const orphanDistricts = await prisma.district.findMany({
    where: {
      stateId: null
    }
  });

  console.log("Orphan Districts:", orphanDistricts.length);

}

checkOrphans()
  .catch(console.error)
  .finally(() => prisma.$disconnect());