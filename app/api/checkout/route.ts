import { NextResponse } from "next/server";

const checkoutLinks: Record<string, string | undefined> = {
  "starter-kit": process.env.WHOP_CHECKOUT_STARTER,
  "creator-pack": process.env.WHOP_CHECKOUT_CREATOR,
  "everything-bundle": process.env.WHOP_CHECKOUT_BUNDLE,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const productId = typeof body.productId === "string" ? body.productId : "";
    const checkoutUrl = checkoutLinks[productId];
    if (!checkoutUrl) {
      return NextResponse.json({ error: "Checkout is not configured for this product yet." }, { status: 503 });
    }
    const parsed = new URL(checkoutUrl);
    if (parsed.protocol !== "https:" || !["whop.com", "www.whop.com"].includes(parsed.hostname)) {
      return NextResponse.json({ error: "Invalid Whop checkout URL configuration." }, { status: 500 });
    }
    return NextResponse.json({ url: parsed.toString() });
  } catch {
    return NextResponse.json({ error: "Unable to start checkout." }, { status: 400 });
  }
}