import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth.config";
import { prisma } from "@/lib/db/prisma";
import { submitVideoGeneration, getUserCredits } from "@/lib/ai/video-pipeline";

// POST /api/videos/generate — Submit a new video generation job
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { prompt, title, aspectRatio, duration } = body;

    // Validate required fields
    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    if (prompt.length > 5000) {
      return NextResponse.json(
        { error: "Prompt must be 5000 characters or less" },
        { status: 400 }
      );
    }

    // Validate optional fields
    const validAspectRatios = ["16:9", "9:16", "1:1", "4:3", "3:4"];
    if (
      aspectRatio &&
      !validAspectRatios.includes(aspectRatio)
    ) {
      return NextResponse.json(
        {
          error: `Invalid aspect ratio. Must be one of: ${validAspectRatios.join(", ")}`,
        },
        { status: 400 }
      );
    }

    if (duration && ![5, 9].includes(duration)) {
      return NextResponse.json(
        { error: "Duration must be either 5 or 9 seconds" },
        { status: 400 }
      );
    }

    // Submit the generation job
    const result = await submitVideoGeneration({
      userId: session.user.id,
      prompt: prompt.trim(),
      title: title || prompt.trim().slice(0, 80),
      aspectRatio: aspectRatio || "16:9",
      duration: duration || 5,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error, creditsRemaining: result.creditsRemaining },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        videoJobId: result.videoJobId,
        message: "Video generation started successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Videos Generate Error]:", error);
    return NextResponse.json(
      { error: "Failed to submit video generation" },
      { status: 500 }
    );
  }
}

// GET /api/videos/generate — Get generation status and user credits
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const jobId = searchParams.get("jobId");

    if (jobId) {
      // Get specific job
      const job = await prisma.videoJob.findUnique({
        where: { id: jobId },
        select: {
          id: true,
          title: true,
          status: true,
          outputUrl: true,
          thumbnailUrl: true,
          errorMessage: true,
          createdAt: true,
          completedAt: true,
        },
      });

      if (!job || job.userId !== session.user.id) {
        return NextResponse.json(
          { error: "Video job not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ job });
    }

    // Get user's credits
    const credits = await getUserCredits(session.user.id);
    return NextResponse.json(credits);
  } catch (error) {
    console.error("[Videos GET Error]:", error);
    return NextResponse.json(
      { error: "Failed to fetch video data" },
      { status: 500 }
    );
  }
}/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
