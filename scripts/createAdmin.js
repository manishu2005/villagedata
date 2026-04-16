const {PrismaClient} = require("@prisma/client")
const bcrypt = require("bcrypt")

const prisma = new PrismaClient();

async function main() {
  const email = "mnish@villageapi.com";
  const password = "mnish@123"; // 
  const bussinessName = "Admin";
  const phone = "9999999999";

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // create admin
  const admin = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      bussinessName,
      phone,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  console.log(" Admin created:");
  console.log({
    email: admin.email,
    password: password, 
  });
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());