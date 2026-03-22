import { NextResponse } from "next/server";

// In-memory store — resets on cold start, good enough for a dev status page
let lastSeen: string | null = null;
let lastNote: string | null = null;

export async function GET() {
  return NextResponse.json({
    alive: lastSeen !== null,
    lastSeen,
    note: lastNote,
    checkedAt: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  lastSeen = new Date().toISOString();
  lastNote = typeof body.note === "string" ? body.note : null;
  return NextResponse.json({ ok: true, lastSeen });
}
