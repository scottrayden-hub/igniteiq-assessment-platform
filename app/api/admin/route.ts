import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Check admin role
    if ((session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const assessments = await db.assessment.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            company: true,
          },
        },
      },
      orderBy: { startedAt: "desc" },
    });

    const rows = assessments.map((a) => ({
      id: a.id,
      company: a.user.company,
      contact: a.user.name,
      email: a.user.email,
      revenue: "—", // Can be added to user model later
      date: a.startedAt.toISOString().split("T")[0],
      status: a.status,
      scores: a.status === "COMPLETED"
        ? {
            overall: a.overallScore || 0,
            people: a.peopleScore || 0,
            data: a.dataScore || 0,
            ai: a.aiScore || 0,
          }
        : null,
    }));

    return NextResponse.json({ assessments: rows });
  } catch (error) {
    console.error("Admin fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
