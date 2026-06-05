import "server-only";

/**
 * Minimal Flutterwave Standard integration. Creates a hosted payment link
 * (MoMo MTN/Airtel + card, RWF). Returns null if keys are not configured so
 * the checkout can fall back to WhatsApp ordering.
 */

export const isFlutterwaveConfigured = Boolean(process.env.FLW_SECRET_KEY);

interface CreatePaymentArgs {
  txRef: string;
  amountRWF: number;
  customer: { name: string; email: string; phone: string };
  redirectUrl: string;
}

export async function createFlutterwavePayment({
  txRef,
  amountRWF,
  customer,
  redirectUrl,
}: CreatePaymentArgs): Promise<{ link: string } | null> {
  const secret = process.env.FLW_SECRET_KEY;
  if (!secret) return null;

  const res = await fetch("https://api.flutterwave.com/v3/payments", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tx_ref: txRef,
      amount: amountRWF,
      currency: "RWF",
      redirect_url: redirectUrl,
      payment_options: "mobilemoneyrwanda,card",
      customer: {
        email: customer.email || "orders@oresteutensil.com",
        phonenumber: customer.phone,
        name: customer.name,
      },
      customizations: {
        title: "Oreste Utensil",
        description: "The art of the table",
      },
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  if (data?.status !== "success" || !data?.data?.link) return null;
  return { link: data.data.link as string };
}

/** Verify a transaction server-side after redirect/webhook. */
export async function verifyFlutterwaveTx(
  txId: string,
): Promise<{ status: string; amount: number; txRef: string } | null> {
  const secret = process.env.FLW_SECRET_KEY;
  if (!secret) return null;
  const res = await fetch(
    `https://api.flutterwave.com/v3/transactions/${txId}/verify`,
    { headers: { Authorization: `Bearer ${secret}` } },
  );
  if (!res.ok) return null;
  const data = await res.json();
  if (data?.status !== "success") return null;
  return {
    status: data.data.status,
    amount: data.data.amount,
    txRef: data.data.tx_ref,
  };
}
