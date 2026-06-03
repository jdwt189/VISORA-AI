/**
 * Video Generation Pipeline
 *
 * Orchestrates the full video generation flow:
 * 1. Validate credits and plan limits
 * 2. Submit prompt to Luma AI Dream Machine
 * 3. Poll for completion
 * 4. Save result to database
 * 5. Deduct credits
 */

import { prisma } from "@/lib/db/prisma";
import { lumaClient, type LumaGenerationRequest } from "./luma-client";

export interface VideoGenerationInput {
  userId: string;
  prompt: string;
  title?: string;
  aspectRatio?: "16:9" | "9:16" | "1:1" | "4:3" | "3:4";
  duration?: 5 | 9;
}

export interface VideoGenerationResult {
  success: boolean;
  videoJobId?: string;
  outputUrl?: string;
  error?: string;
  creditsRemaining?: number;
}

/**
 * Submit a video generation job
 */
export async function submitVideoGeneration(
  input: VideoGenerationInput
): Promise<VideoGenerationResult> {
  try {
    // 1. Check API key is configured
    if (!lumaClient.isConfigured()) {
      return {
        success: false,
        error:
          "AI video generation is not configured. Please set the LUMA_API_KEY environment variable.",
      };
    }

    // 2. Check user's subscription and credits
    const subscription = await prisma.subscription.findUnique({
      where: { userId: input.userId },
    });

    if (!subscription) {
      return {
        success: false,
        error: "No active subscription found. Please sign up for a plan.",
      };
    }

    if (subscription.creditsUsed >= subscription.creditsLimit) {
      return {
        success: false,
        error: "You've run out of credits. Please upgrade your plan.",
        creditsRemaining: 0,
      };
    }

    const estimatedCost = input.duration && input.duration > 5 ? 2 : 1;
    if (
      subscription.creditsUsed + estimatedCost >
      subscription.creditsLimit
    ) {
      return {
        success: false,
        error:
          "Not enough credits for this video. You need " +
          estimatedCost +
          " credits but only have " +
          (subscription.creditsLimit - subscription.creditsUsed) +
          " remaining.",
        creditsRemaining:
          subscription.creditsLimit - subscription.creditsUsed,
      };
    }

    // 3. Create a PENDING video job in the database
    const videoJob = await prisma.videoJob.create({
      data: {
        userId: input.userId,
        title: input.title || input.prompt.slice(0, 80),
        prompt: input.prompt,
        status: "PENDING",
        aspectRatio: input.aspectRatio || "16:9",
        duration: input.duration || 5,
        creditsCost: estimatedCost,
      },
    });

    // 4. Submit to Luma AI (asynchronously - don't await to return quickly)
    processVideoGeneration(videoJob.id, input).catch((err) => {
      console.error(`[VideoPipeline] Background processing failed:`, err);
    });

    return {
      success: true,
      videoJobId: videoJob.id,
    };
  } catch (error) {
    console.error("[VideoPipeline] Submission error:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred",
    };
  }
}

/**
 * Process video generation in the background with polling
 */
async function processVideoGeneration(
  jobId: string,
  input: VideoGenerationInput
): Promise<void> {
  // Maximum polling attempts (5 min timeout at ~10s intervals)
  const MAX_POLLS = 30;
  const POLL_INTERVAL = 10000; // 10 seconds

  try {
    // Update status to PROCESSING
    await prisma.videoJob.update({
      where: { id: jobId },
      data: { status: "PROCESSING" },
    });

    // Submit to Luma AI
    const lumaRequest: LumaGenerationRequest = {
      prompt: input.prompt,
      aspect_ratio: input.aspectRatio || "16:9",
      duration: input.duration || 5,
    };

    const generation = await lumaClient.generateVideo(lumaRequest);
    const generationId = generation.id;

    // Poll for completion
    for (let attempt = 0; attempt < MAX_POLLS; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL));

      const status = await lumaClient.getGenerationStatus(generationId);

      if (status.state === "completed" && status.video?.url) {
        // Success! Save the result
        await prisma.videoJob.update({
          where: { id: jobId },
          data: {
            status: "COMPLETED",
            outputUrl: status.video.url,
            thumbnailUrl: status.video.thumbnail_url || null,
            completedAt: new Date(),
            metadata: {
              generationId,
              lumaResponse: {
                duration: status.video.duration,
                createdAt: status.created_at,
              },
            },
          },
        });

        // Deduct credits
        await prisma.subscription.update({
          where: { userId: input.userId },
          data: {
            creditsUsed: { increment: input.duration && input.duration > 5 ? 2 : 1 },
          },
        });

        return;
      }

      if (status.state === "failed") {
        throw new Error(
          status.failure_reason || "Video generation failed on Luma AI"
        );
      }

      // Still processing, continue polling
      console.log(
        `[VideoPipeline] Polling ${attempt + 1}/${MAX_POLLS}: ${status.state}`
      );
    }

    // Timed out after max polls
    throw new Error("Video generation timed out. Please try again.");
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Video generation failed";

    // Update job as failed
    await prisma.videoJob.update({
      where: { id: jobId },
      data: {
        status: "FAILED",
        errorMessage,
      },
    });

    console.error(`[VideoPipeline] Job ${jobId} failed:`, errorMessage);
  }
}

/**
 * Get a user's remaining credits
 */
export async function getUserCredits(userId: string): Promise<{
  used: number;
  limit: number;
  remaining: number;
}> {
  const subscription = await prisma.subscription.findUnique({
    where: { userId },
  });

  if (!subscription) {
    return { used: 0, limit: 10, remaining: 10 };
  }

  return {
    used: subscription.creditsUsed,
    limit: subscription.creditsLimit,
    remaining: Math.max(0, subscription.creditsLimit - subscription.creditsUsed),
  };
}