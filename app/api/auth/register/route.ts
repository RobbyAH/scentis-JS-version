import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma"; // Assumes alias @/lib/prisma is not set by default but next usually sets @ to root.
// If @ alias is not set, I should use relative path or ensure tsconfig uses it.
// Default Next.js setup uses @/ as alias for src/ or root/
// But I don't see tsconfig.json content yet. I'll assume standard Next.js setup.
// Actually, looking at file locations, it seems standard.
// I'll use relative path to be safe: '../../../lib/prisma' or '@/lib/prisma' if I'm confident.
// I'll stick to '@/lib/prisma' and if it fails I'll fix tsconfig.

export async function POST(request: Request) {
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const validRole = role === "ADMIN" ? "ADMIN" : "USER";

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: validRole,
      },
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      { message: "User created", user: userWithoutPassword },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
