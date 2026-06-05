import { NextResponse } from "next/server";
import { repriceCart, createOrder } from "@/lib/orders";
import {
  createFlutterwavePayment,
  isFlutterwaveConfigured,
} from "@/lib/flutterwave";
import type { OrderCustomer } from "@/lib/types";

export async function POST(req: Request) {
  let body: {
    customer?: OrderCustomer;
    items?: { productId: string; qty: number }[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const { customer, items } = body;
  if (
    !customer?.name?.trim() ||
    !customer?.phone?.trim() ||
    !customer?.address?.trim()
  ) {
    return NextResponse.json(
      { error: "Please fill in your name, phone and delivery address." },
      { status: 400 },
    );
  }

  const priced = await repriceCart(items ?? []);
  if (!priced) {
    return NextResponse.json(
      { error: "Your cart is empty or items are unavailable." },
      { status: 400 },
    );
  }

  // Online payment not yet wired — tell the client to use WhatsApp.
  if (!isFlutterwaveConfigured) {
    return NextResponse.json({
      status: "fallback",
      reason: "online-payment-unconfigured",
      total: priced.total,
    });
  }

  const txRef = `oreste-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await createOrder({
    customer,
    lines: priced.lines,
    total: priced.total,
    channel: "flutterwave",
    flwRef: txRef,
  });

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const payment = await createFlutterwavePayment({
    txRef,
    amountRWF: priced.total,
    customer: {
      name: customer.name,
      email: customer.email ?? "",
      phone: customer.phone,
    },
    redirectUrl: `${origin}/checkout/success`,
  });

  if (!payment) {
    return NextResponse.json(
      { error: "Could not start payment. Please try WhatsApp ordering." },
      { status: 502 },
    );
  }

  return NextResponse.json({ status: "redirect", link: payment.link });
}
