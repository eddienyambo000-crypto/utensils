import { NextResponse } from "next/server";
import { verifyFlutterwaveTx, isFlutterwaveConfigured } from "@/lib/flutterwave";
import { markOrderPaidByRef } from "@/lib/orders";

/**
 * Flutterwave webhook. Validates the `verif-hash` header against FLW_SECRET_HASH,
 * re-verifies the transaction with Flutterwave, then marks the order paid.
 */
export async function POST(req: Request) {
  if (!isFlutterwaveConfigured) {
    return NextResponse.json({ ok: true });
  }

  const signature = req.headers.get("verif-hash");
  const expected = process.env.FLW_SECRET_HASH;
  if (!expected || signature !== expected) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: {
    data?: { id?: number | string; tx_ref?: string; status?: string };
  };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }

  const txId = payload?.data?.id;
  if (!txId) return NextResponse.json({ ok: true });

  const verified = await verifyFlutterwaveTx(String(txId));
  if (verified?.status === "successful" && verified.txRef) {
    await markOrderPaidByRef(verified.txRef);
  }

  return NextResponse.json({ ok: true });
}
