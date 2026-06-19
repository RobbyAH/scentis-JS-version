const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkRaw() {
  try {
    // Use queryRaw to get raw data without validation
    const orders = await prisma.$queryRaw`SELECT id, status FROM \`Order\``;
    console.log("Raw Orders:", orders);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkRaw();
