import { auth } from "@/lib/auth/auth.config";
import { createCheckoutSession } from "@/lib/stripe/stripe";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { plan } = await request.json();
    const validPlans = ["STARTER", "PRO", "ENTERPRISE"];

    if (!validPlans.includes(plan)) {
      return new Response(JSON.stringify({ error: "Invalid plan" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const checkoutSession = await createCheckoutSession(
      session.user.id!,
      session.user.email,
      plan as "STARTER" | "PRO" | "ENTERPRISE"
    );

    return new Response(
      JSON.stringify({ url: checkoutSession.url }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("[Checkout Error]:", error);
    return new Response(
      JSON.stringify({ error: "Failed to create checkout session" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}