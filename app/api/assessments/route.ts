import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateAssessmentScores } from "@/lib/scoring";
import { getPillarForQuestion } from "@/lib/questions";
import {
  sendScorecardEmail,
  sendInternalNotification,
} from "@/lib/email";

// ── POST: Submit assessment answers ────────
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { answers } = await req.json();

    if (!answers || typeof answers !== "object") {
      return NextResponse.json(
        { error: "Answers are required" },
        { status: 400 }
      );
    }

    // Calculate scores
    const result = calculateAssessmentScores(answers);

    // Create assessment record
    const assessment = await db.assessment.create({
      data: {
        userId,
        status: "COMPLETED",
        overallScore: result.overall,
        peopleScore: result.pillars.find((p) => p.pillarId === "people")?.percentage || 0,
        dataScore: result.pillars.find((p) => p.pillarId === "data")?.percentage || 0,
        aiScore: result.pillars.find((p) => p.pillarId === "ai")?.percentage || 0,
        readinessLevel: result.readinessLevel,
        completedAt: new Date(),
        answers: {
          create: Object.entries(answers).map(([questionId, value]) => {
            const pillar = getPillarForQuestion(questionId);
            return {
              questionId,
              pillar: pillar?.id || "unknown",
              value: value as number,
              optionIndex: 0, // Could be refined
            };
          }),
        },
      },
    });

    // Log event
    await db.auditLog.create({
      data: {
        userId,
        action: "assessment_completed",
        metadata: {
          assessmentId: assessment.id,
          overallScore: result.overall,
          readinessLevel: result.readinessLevel,
        },
      },
    });

    // Send emails (non-blocking)
    const user = await db.user.findUnique({ where: { id: userId } });
    if (user) {
      const scorecardUrl = `${process.env.NEXTAUTH_URL}/scorecard?id=${assessment.id}`;

      sendScorecardEmail(
        user.email,
        user.name,
        user.company,
        result.overall,
        result.readinessLevel,
        scorecardUrl
      ).catch(console.error);

      sendInternalNotification(
        user.company,
        user.name,
        user.email,
        result.overall,
        result.readinessLevel
      ).catch(console.error);
    }

    return NextResponse.json({
      success: true,
      assessmentId: assessment.id,
      scores: result,
    });
  } catch (error) {
    console.error("Assessment submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ── GET: Retrieve scorecard data ───────────
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const assessmentId = searchParams.get("id");

    if (!assessmentId) {
      return NextResponse.json(
        { error: "Assessment ID is required" },
        { status: 400 }
      );
    }

    const assessment = await db.assessment.findUnique({
      where: { id: assessmentId },
      include: {
        user: { select: { company: true, name: true } },
        answers: true,
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: "Assessment not found" },
        { status: 404 }
      );
    }

    // Reconstruct the full score result from stored answers
    const answerMap: Record<string, number> = {};
    assessment.answers.forEach((a) => {
      answerMap[a.questionId] = a.value;
    });

    const result = calculateAssessmentScores(answerMap);

    return NextResponse.json({
      overall: assessment.overallScore,
      readinessLevel: result.readinessLevel,
      readinessColor: result.readinessColor,
      readinessBadge: result.readinessBadge,
      readinessDescription: result.readinessDescription,
      company: assessment.user.company,
      pillars: result.pillars,
    });
  } catch (error) {
    console.error("Assessment fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
