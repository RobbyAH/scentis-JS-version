const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkUser() {
  try {
    const user = await prisma.user.findFirst({
      where: { email: "admin@gmail.com" }, // Assuming this is the email from the screenshot
    });
    console.log("User:", JSON.stringify(user, null, 2));

    // Also check for Robby if email is different
    const userRobby = await prisma.user.findFirst({
      where: { name: "Robby Ardiansyah Hudaya" },
    });
    console.log("User Robby:", JSON.stringify(userRobby, null, 2));
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkUser();
