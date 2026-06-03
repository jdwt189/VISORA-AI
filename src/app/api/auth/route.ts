// Next.js API route for authentication
// This file defines the API endpoints used by next-auth

export async function GET(request: Request) {
  return new Response(
    JSON.stringify({
      message: "VisionScript AI auth endpoints",
      providers: ["credentials", "github"],
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, avatarUrl } = body;

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "User authenticated successfully",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}