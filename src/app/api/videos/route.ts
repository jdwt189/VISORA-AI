import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth.config";
import { prisma } from "@/lib/db/prisma";

// GET /api/videos — List the authenticated user's video jobs
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 100);
    const offset = parseInt(searchParams.get("offset") || "0");
    const status = searchParams.get("status");

    const where: any = { userId: session.user.id };
    if (status) {
      where.status = status.toUpperCase();
    }

    const [videos, total] = await Promise.all([
      prisma.videoJob.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
        select: {
          id: true,
          title: true,
          status: true,
          prompt: true,
          aspectRatio: true,
          duration: true,
          outputUrl: true,
          thumbnailUrl: true,
          errorMessage: true,
          creditsCost: true,
          createdAt: true,
          completedAt: true,
        },
      }),
      prisma.videoJob.count({ where }),
    ]);

    return NextResponse.json({ videos, total, limit, offset });
  } catch (error) {
    console.error("[Videos List Error]:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}