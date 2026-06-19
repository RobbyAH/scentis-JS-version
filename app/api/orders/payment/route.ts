import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { orderId, paymentProof } = await request.json();

    if (!orderId || !paymentProof) {
      return NextResponse.json(
        { message: "Missing orderId or paymentProof" },
        { status: 400 },
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        status: "MENUNGGU_KONFIRMASI",
        paymentProof: paymentProof,
      },
    });

    return NextResponse.json(updatedOrder);
  } catch (error: any) {
    console.error("Payment update error:", error);
    return NextResponse.json(
      { message: "Failed to update payment status" },
      { status: 500 },
    );
  }
}
