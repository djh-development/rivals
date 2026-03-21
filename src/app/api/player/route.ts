import { NextRequest, NextResponse } from "next/server";
import { findPlayer, getPlayer } from "@/lib/api";

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username");
  if (!username) {
    return NextResponse.json({ error: "username required" }, { status: 400 });
  }

  const found = await findPlayer(username);
  if (!found) {
    return NextResponse.json({ error: "Player not found" }, { status: 404 });
  }

  const uid = (found as { uid?: string; player_uid?: string }).uid
    ?? (found as { uid?: string; player_uid?: string }).player_uid;

  if (!uid) {
    return NextResponse.json(found);
  }

  const detail = await getPlayer(uid);
  return NextResponse.json(detail ?? found);
}
