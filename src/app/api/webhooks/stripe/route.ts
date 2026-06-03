import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/stripe";
import { prisma } from "@/lib/db/prisma";

// Stripe webhook signature verification
async function getRawBody(req: NextRequest): Promise<Buffer> {
  const bytes = await req.arrayBuffer();
  return Buffer.from(bytes);
}

export async function POST(req: NextRequest) {
  const body = await getRawBody(req);
  const signature = req.headers.get("stripe-signature") || "";
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("[Stripe Webhook] Signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.userId;
        const planTier = session.metadata?.plan || "STARTER";

        if (userId && session.customer) {
          // Update or create subscription record in database
          await prisma.subscription.upsert({
            where: { userId },
            update: {
              stripeCustomerId: session.customer as string,
              stripeSubscriptionId: session.subscription as string,
              status: "ACTIVE",
              planTier: planTier as any,
              currentPeriodStart: new Date(
                (session.current_period_start || Date.now()) * 1000
              ),
              currentPeriodEnd: new Date(
                (session.current_period_end || Date.now()) * 1000
              ),
            },
            create: {
              userId,
              planTier: planTier as any,
              status: "ACTIVE",
              stripeCustomerId: session.customer as string,
              stripeSubscriptionId: session.subscription as string,
              creditsLimit: planTier === "PRO" ? 500 : planTier === "ENTERPRISE" ? 5000 : 100,
            },
          });
        }
        break;
      }

      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const subId = subscription.id;
        const status = subscription.status.toUpperCase();

        await prisma.subscription.updateMany({
          where: { stripeSubscriptionId: subId },
          data: {
            status: status as any,
            currentPeriodStart: new Date(
              (subscription.current_period_start || Date.now()) * 1000
            ),
            currentPeriodEnd: new Date(
              (subscription.current_period_end || Date.now()) * 1000
            ),
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
          },
        });
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object;
        const subId = invoice.subscription as string;

        if (subId) {
          await prisma.subscription.updateMany({
            where: { stripeSubscriptionId: subId },
            data: {
              status: "ACTIVE",
              creditsUsed: 0, // Reset credits at billing cycle
            },
          });
        }
        break;
      }

      case "invoice.payment_failed": {
        const failedInvoice = event.data.object;
        const failedSubId = failedInvoice.subscription as string;

        if (failedSubId) {
          await prisma.subscription.updateMany({
            where: { stripeSubscriptionId: failedSubId },
            data: { status: "PAST_DUE" },
          });
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Stripe Webhook] Processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}