import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Update KONFIRMASI_PEMBAYARAN -> MENUNGGU_KONFIRMASI
    await prisma.$executeRawUnsafe(
      `UPDATE \`Order\` SET status = 'MENUNGGU_KONFIRMASI' WHERE status = 'KONFIRMASI_PEMBAYARAN'`,
    );

    // Update PESANAN_DIANTAR -> DIKIRIM
    await prisma.$executeRawUnsafe(
      `UPDATE \`Order\` SET status = 'DIKIRIM' WHERE status = 'PESANAN_DIANTAR'`,
    );

    // Update PESANAN_DITERIMA -> SELESAI
    await prisma.$executeRawUnsafe(
      `UPDATE \`Order\` SET status = 'SELESAI' WHERE status = 'PESANAN_DITERIMA'`,
    );

    return NextResponse.json({
      message: "Database migration completed successfully",
    });
  } catch (error: any) {
    console.error("Migration error:", error);
    return NextResponse.json(
      { message: "Migration failed", error: error.message },
      { status: 500 },
    );
  }
}
