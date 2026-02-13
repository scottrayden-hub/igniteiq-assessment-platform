import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { sendWelcomeEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const { name, email, company, phone, password } = await req.json();

    if (!name || !email || !company || !password) {
      return NextResponse.json(
        { error: "Name, email, company, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await db.user.create({
      data: {
        name,
        email,
        company,
        phone: phone || null,
        password: hashedPassword,
        role: "CLIENT",
      },
    });

    await db.auditLog.create({
      data: {
        userId: user.id,
        action: "signup",
        metadata: { company, email },
      },
    });

    sendWelcomeEmail(email, name).catch(console.error);

    return NextResponse.json({ success: true, userId: user.id });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
