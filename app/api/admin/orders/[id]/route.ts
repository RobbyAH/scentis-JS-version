import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { jwtVerify } from "jose";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const token = request.headers
      .get("cookie")
      ?.split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET || "your-super-secret-jwt-key",
    );
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { status, receiptNumber } = await request.json();

    // Validasi status flow (optional but recommended)
    // MENUNGGU_KONFIRMASI -> DIKONFIRMASI -> DIKEMAS
    // DIKEMAS -> DIKIRIM (wajib resi?)

    const updateData: any = { status };
    if (status === "DIKIRIM" && receiptNumber) {
      updateData.shippingMethod = `Resi: ${receiptNumber}`; // Simpan resi di shippingMethod atau field baru jika ada
    }

    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, order: updatedOrder });
  } catch (error: any) {
    console.error("Update order error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update order" },
      { status: 500 },
    );
  }
}
