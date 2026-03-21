import type { Hero, HeroDetail, PlayerData } from "./types";

const API_BASE = "https://marvelrivalsapi.com/api/v1";
export const IMAGE_BASE = "https://marvelrivalsapi.com";

function apiHeaders(): Record<string, string> {
  const key = process.env.MARVEL_RIVALS_API_KEY;
  return key ? { "x-api-key": key } : {};
}

// 24-hour cache — game data only changes on weekly patches
const GAME_DATA_REVALIDATE = 86400;

export async function getHeroes(): Promise<Hero[]> {
  try {
    const res = await fetch(`${API_BASE}/heroes`, {
      headers: apiHeaders(),
      next: { revalidate: GAME_DATA_REVALIDATE, tags: ["heroes"] },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.heroes ?? data ?? [];
  } catch {
    return [];
  }
}

export async function getHero(slug: string): Promise<HeroDetail | null> {
  try {
    const res = await fetch(`${API_BASE}/heroes/${encodeURIComponent(slug)}`, {
      headers: apiHeaders(),
      next: { revalidate: GAME_DATA_REVALIDATE, tags: ["heroes"] },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function findPlayer(username: string): Promise<PlayerData | null> {
  try {
    const res = await fetch(
      `${API_BASE}/find-player/${encodeURIComponent(username)}`,
      { headers: apiHeaders(), cache: "no-store" }
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getPlayer(uid: string): Promise<PlayerData | null> {
  try {
    const res = await fetch(`${API_BASE}/player/${encodeURIComponent(uid)}`, {
      headers: apiHeaders(),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export function heroImage(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${IMAGE_BASE}${path}`;
}

export function getRoleColor(role: string): string {
  const r = (role ?? "").toLowerCase();
  if (r.includes("duelist")) return "#e53e3e";
  if (r.includes("vanguard")) return "#4299e1";
  if (r.includes("strategist")) return "#48bb78";
  return "#6b7280";
}
