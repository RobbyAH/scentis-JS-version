const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function testUpdate() {
  try {
    // Find an order to update
    const order = await prisma.order.findFirst();
    if (!order) {
      console.log("No orders found to test.");
      return;
    }
    console.log("Original Order Status:", order.status);

    // Try to update to 'DIKEMAS' using string literal
    const updated = await prisma.order.update({
      where: { id: order.id },
      data: { status: "DIKEMAS" },
    });
    console.log("Updated Order Status:", updated.status);

    // Revert it back if needed, or leave it. This is a test.
  } catch (error) {
    console.error("Update failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testUpdate();
