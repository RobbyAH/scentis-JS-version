import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { jwtVerify } from "jose";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const category = searchParams.get("category");

  try {
    const filters: any = {};
    if (search) {
      filters.name = {
        contains: search,
      };
    }
    if (category) {
      filters.category = category;
    }

    const products = await prisma.product.findMany({
      where: filters,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching products" },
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

    if (payload.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { name, description, price, stock, image, category } = body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        image,
        category,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error("Create product error:", error);
    try {
      const fs = require("fs");
      fs.appendFileSync(
        "debug_log.txt",
        `[${new Date().toISOString()}] Error creating product: ${error.message}\nStack: ${error.stack}\n`,
      );
    } catch (e) {
      console.error("Failed to write to log file", e);
    }
    return NextResponse.json(
      { message: `Error creating product: ${error.message}` },
      { status: 500 },
    );
  }
}
