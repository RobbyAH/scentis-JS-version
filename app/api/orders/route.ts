import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { jwtVerify } from "jose";

export async function GET(request: Request) {
  try {
    const token = request.headers
      .get("cookie")
      ?.split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET || "your-super-secret-jwt-key",
    );
    const { payload } = await jwtVerify(token, secret);

    let orders;
    if (payload.role === "ADMIN") {
      orders = await prisma.order.findMany({
        include: {
          items: { include: { product: true } },
          user: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
      });
    } else {
      orders = await prisma.order.findMany({
        where: { userId: payload.userId as string },
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: "desc" },
      });
    }

    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching orders" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const token = request.headers
      .get("cookie")
      ?.split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET || "your-super-secret-jwt-key",
    );
    const { payload } = await jwtVerify(token, secret);

    const { items, total } = await request.json(); // items: { productId, quantity, price }[]

    if (!items || items.length === 0) {
      return NextResponse.json(
        { message: "No items in order" },
        { status: 400 },
      );
    }

    const order = await prisma.order.create({
      data: {
        userId: payload.userId as string,
        total: parseFloat(total),
        status: "MENUNGGU_PEMBAYARAN",
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { message: "Error creating order" },
      { status: 500 },
    );
  }
}
