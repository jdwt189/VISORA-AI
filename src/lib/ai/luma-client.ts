/**
 * Luma AI Dream Machine API client
 *
 * Docs: https://docs.lumalabs.ai/docs/api
 * Base URL: https://api.lumalabs.ai/dream-machine/v1
 */

const LUMA_API_BASE = "https://api.lumalabs.ai/dream-machine/v1";

export interface LumaGenerationRequest {
  prompt: string;
  aspect_ratio?: "16:9" | "9:16" | "1:1" | "4:3" | "3:4";
  duration?: 5 | 9;
  model?: string;
  user_prompt?: string;
}

export interface LumaGenerationResponse {
  id: string;
  state: "pending" | "processing" | "completed" | "failed";
  video?: {
    url: string;
    thumbnail_url?: string;
    duration?: number;
  };
  failure_reason?: string;
  created_at: string;
  metadata?: Record<string, unknown>;
}

export interface LumaErrorResponse {
  error: {
    message: string;
    code?: string;
    status?: number;
  };
}

class LumaAIClient {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.LUMA_API_KEY || "";
  }

  private get headers(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    };
  }

  /**
   * Submit a new video generation request
   */
  async generateVideo(
    request: LumaGenerationRequest
  ): Promise<LumaGenerationResponse> {
    const response = await fetch(`${LUMA_API_BASE}/generations`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error: LumaErrorResponse = await response.json().catch(() => ({
        error: { message: `HTTP ${response.status}: ${response.statusText}` },
      }));
      throw new Error(error.error?.message || "Failed to create generation");
    }

    return response.json();
  }

  /**
   * Poll the status of a generation
   */
  async getGenerationStatus(
    generationId: string
  ): Promise<LumaGenerationResponse> {
    const response = await fetch(
      `${LUMA_API_BASE}/generations/${generationId}`,
      {
        headers: this.headers,
      }
    );

    if (!response.ok) {
      const error: LumaErrorResponse = await response.json().catch(() => ({
        error: { message: `HTTP ${response.status}: ${response.statusText}` },
      }));
      throw new Error(
        error.error?.message || "Failed to get generation status"
      );
    }

    return response.json();
  }

  /**
   * List all generations (with optional filters)
   */
  async listGenerations(
    options?: { limit?: number; offset?: number; status?: string }
  ): Promise<LumaGenerationResponse[]> {
    const params = new URLSearchParams();
    if (options?.limit) params.set("limit", String(options.limit));
    if (options?.offset) params.set("offset", String(options.offset));
    if (options?.status) params.set("status", options.status);

    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await fetch(`${LUMA_API_BASE}/generations${query}`, {
      headers: this.headers,
    });

    if (!response.ok) {
      const error: LumaErrorResponse = await response.json().catch(() => ({
        error: { message: `HTTP ${response.status}: ${response.statusText}` },
      }));
      throw new Error(
        error.error?.message || "Failed to list generations"
      );
    }

    return response.json();
  }

  /**
   * Delete a generation
   */
  async deleteGeneration(generationId: string): Promise<void> {
    const response = await fetch(
      `${LUMA_API_BASE}/generations/${generationId}`,
      {
        method: "DELETE",
        headers: this.headers,
      }
    );

    if (!response.ok) {
      const error: LumaErrorResponse = await response.json().catch(() => ({
        error: { message: `HTTP ${response.status}: ${response.statusText}` },
      }));
      throw new Error(
        error.error?.message || "Failed to delete generation"
      );
    }
  }

  /**
   * Check if the API client is properly configured
   */
  isConfigured(): boolean {
    return this.apiKey.length > 0 && this.apiKey !== "your_luma_api_key";
  }
}

// Export singleton instance
export const lumaClient = new LumaAIClient();