import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    return NextResponse.json(
      { ok: false, error: "TELEGRAM_BOT_TOKEN not set" },
      { status: 200 }
    );
  }

  try {
    const [meRes, webhookRes] = await Promise.all([
      fetch(`https://api.telegram.org/bot${token}/getMe`),
      fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`),
    ]);

    const [me, webhook] = await Promise.all([meRes.json(), webhookRes.json()]);

    return NextResponse.json({
      ok: me.ok === true,
      bot: me.ok ? me.result : null,
      webhook: webhook.ok ? webhook.result : null,
      checkedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to reach Telegram API" },
      { status: 200 }
    );
  }
}
