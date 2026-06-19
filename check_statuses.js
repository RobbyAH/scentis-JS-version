const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkStatuses() {
  try {
    const orders = await prisma.order.findMany({
      select: { id: true, status: true },
    });
    console.log("Order Statuses:", JSON.stringify(orders, null, 2));
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkStatuses();
