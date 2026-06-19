import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, message } = body;

    const feedback = await prisma.feedback.create({
      data: {
        name,
        phone,
        message,
      },
    });

    return NextResponse.json(feedback, { status: 201 });
  } catch (error) {
    console.error("Feedback error:", error);
    return NextResponse.json(
      { message: "Error submitting feedback" },
      { status: 500 },
    );
  }
}
