const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function updateRole() {
  try {
    const updatedUser = await prisma.user.updateMany({
      where: { email: "admin@gmail.com" }, // Assuming this is the admin
      data: { role: "ADMIN" },
    });
    console.log("Updated User:", updatedUser);

    const updatedRobby = await prisma.user.updateMany({
      where: { name: "Robby Ardiansyah Hudaya" },
      data: { role: "ADMIN" },
    });
    console.log("Updated Robby:", updatedRobby);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

updateRole();
