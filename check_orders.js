const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkOrders() {
  try {
    const orders = await prisma.order.findMany();
    console.log("Current Orders:", JSON.stringify(orders, null, 2));
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkOrders();
