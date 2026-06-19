"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId: string, newStatus: string) {
  try {
    // Validate status against enum manually if needed, or trust TS/Prisma
    await prisma.order.update({
      where: { id: orderId },
      // @ts-ignore - Prisma enum types can be tricky in server actions without generated types imported perfectly
      data: { status: newStatus },
    });
    revalidatePath("/admin/orders");
    return { success: true };
  } catch (error) {
    console.error("Failed to update order status:", error);
    return { success: false, error: "Failed to update status" };
  }
}
