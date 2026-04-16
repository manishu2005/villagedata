const {PrismaClient} = require("@prisma/client");

const prisma = new PrismaClient();

async function checkHierarchy() {
    const villages = await prisma.village.findMany({
        take:5,
        include:{
            subdistrict:{
                include:{
                    district:{
                        include:{
                            state:true
                        }
                    }
                }
            }
        }
    });

    villages.forEach((v,i)=>{
        console.log(`\nVillage ${i+1}:`);
        console.log("Village", v.name);
        console.log("subDistrict", v.subdistrict?.name);
        console.log("district", v.subdistrict?.district?.name);
        console.log("State", v.subdistrict?.district?.state?.name)


    })
}

checkHierarchy().catch(console.error).finally(()=>prisma.$disconnect());