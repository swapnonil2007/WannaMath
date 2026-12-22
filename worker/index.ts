interface AssetFetcher {
  fetch(request: Request | string | URL): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

const RAZORPAY_ORDERS_URL = "https://api.razorpay.com/v1/orders";
const MIN_AMOUNT_PAISE = 100;
const MAX_AMOUNT_PAISE = 50_000_000;

function json(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}

function generateReceipt(): string {
  const rand = new Uint8Array(4);
  crypto.getRandomValues(rand);
  return `wm_${Date.now()}_${bytesToHex(rand)}`.slice(0, 40);
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  );
  return bytesToHex(new Uint8Array(signature));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

async function handleCreateOrder(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
  }

  const keyId = env.RAZORPAY_KEY_ID?.trim();
  const keySecret = env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) {
    return json(
      { error: "Razorpay is not configured on this deployment yet." },
      503
    );
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "Invalid JSON request body." }, 400);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid JSON request body." }, 400);
  }

  const amount = payload.amount;
  if (
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    !Number.isInteger(amount) ||
    amount < MIN_AMOUNT_PAISE ||
    amount > MAX_AMOUNT_PAISE
  ) {
    return json(
      {
        error:
          "Amount must be an integer between 100 and 50,000,000 paise (₹1 to ₹5,00,000).",
      },
      400
    );
  }

  const rawCurrency = payload.currency;
  const currency =
    rawCurrency === undefined
      ? "INR"
      : typeof rawCurrency === "string"
        ? rawCurrency.trim().toUpperCase()
        : "";
  if (currency !== "INR") {
    return json({ error: "Only INR currency is supported." }, 400);
  }

  const rawReceipt = payload.receipt;
  const receipt =
    typeof rawReceipt === "string" && rawReceipt.trim().length > 0
      ? rawReceipt.trim().slice(0, 40)
      : generateReceipt();

  const authHeader = `Basic ${btoa(`${keyId}:${keySecret}`)}`;

  let rzpRes: Response;
  try {
    rzpRes = await fetch(RAZORPAY_ORDERS_URL, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, currency, receipt }),
    });
  } catch {
    return json({ error: "Unable to reach Razorpay API right now." }, 500);
  }

  const rzpBody = (await rzpRes.json().catch(() => null)) as {
    id?: string;
    amount?: number;
    currency?: string;
    error?: { description?: string };
  } | null;

  if (rzpRes.status === 401 || rzpRes.status === 403) {
    return json({ error: "Razorpay authentication failed." }, 401);
  }
  if (rzpRes.status === 400) {
    return json(
      {
        error:
          rzpBody?.error?.description || "Invalid Razorpay order request.",
      },
      400
    );
  }
  if (!rzpRes.ok || !rzpBody?.id) {
    return json(
      { error: "Unable to create Razorpay order right now." },
      500
    );
  }

  return json(
    {
      order_id: rzpBody.id,
      amount: rzpBody.amount ?? amount,
      currency: rzpBody.currency ?? currency,
      key_id: keyId,
    },
    200
  );
}

async function handleVerifyPayment(
  request: Request,
  env: Env
): Promise<Response> {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
  }

  const keySecret = env.RAZORPAY_KEY_SECRET?.trim();
  if (!keySecret) {
    return json(
      {
        verified: false,
        error: "Razorpay verification is not configured on this deployment.",
      },
      503
    );
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json(
        { verified: false, error: "Invalid JSON request body." },
        400
      );
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return json(
      { verified: false, error: "Invalid JSON request body." },
      400
    );
  }

  const orderId =
    typeof payload.razorpay_order_id === "string"
      ? payload.razorpay_order_id.trim()
      : "";
  const paymentId =
    typeof payload.razorpay_payment_id === "string"
      ? payload.razorpay_payment_id.trim()
      : "";
  const signature =
    typeof payload.razorpay_signature === "string"
      ? payload.razorpay_signature.trim().toLowerCase()
      : "";

  if (!orderId || !paymentId || !signature) {
    return json(
      {
        verified: false,
        error: "Missing required Razorpay verification fields.",
      },
      400
    );
  }

  const expectedSignature = await hmacSha256Hex(
    keySecret,
    `${orderId}|${paymentId}`
  );

  if (!timingSafeEqual(expectedSignature, signature)) {
    return json(
      {
        verified: false,
        error: "Payment signature verification failed.",
      },
      400
    );
  }

  return json(
    {
      verified: true,
      order_id: orderId,
      payment_id: paymentId,
    },
    200
  );
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/create-order") {
      return handleCreateOrder(request, env);
    }

    if (url.pathname === "/api/verify-payment") {
      return handleVerifyPayment(request, env);
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ error: "API route not found." }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
