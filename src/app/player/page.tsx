"use client";

import { useState } from "react";
import Image from "next/image";
import type { PlayerData } from "@/lib/types";
import { heroImage } from "@/lib/api";

export default function PlayerPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [player, setPlayer] = useState<PlayerData | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setPlayer(null);

    try {
      const res = await fetch(
        `/api/player?username=${encodeURIComponent(query.trim())}`
      );
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Player not found");
      } else {
        setPlayer(await res.json());
      }
    } catch {
      setError("Search failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  }

  const playerName =
    (player as PlayerData & { player_name?: string })?.player_name ??
    player?.name;
  const iconSrc = heroImage(player?.icon ?? player?.player_icon);

  return (
    <main
      style={{
        maxWidth: "640px",
        margin: "0 auto",
        padding: "72px 24px 80px",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "48px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "8px",
            fontFamily: "var(--font-display)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--red)",
          }}
        >
          <div
            style={{ width: "24px", height: "1px", background: "var(--red)" }}
          />
          INTELLIGENCE
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 6vw, 64px)",
            fontWeight: 900,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 0.95,
            color: "var(--text)",
          }}
        >
          PLAYER
          <br />
          <span style={{ color: "var(--red)" }}>LOOKUP</span>
        </h1>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} style={{ marginBottom: "40px" }}>
        <div style={{ display: "flex", gap: "0" }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter username..."
            style={{
              flex: 1,
              padding: "14px 18px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRight: "none",
              color: "var(--text)",
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              outline: "none",
              clipPath:
                "polygon(0 0, calc(100% - 0px) 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "14px 28px",
              background: loading ? "rgba(204,14,26,0.4)" : "var(--red)",
              border: "1px solid var(--red)",
              color: "white",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: loading ? "not-allowed" : "pointer",
              clipPath:
                "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)",
              transition: "background 0.15s ease",
            }}
          >
            {loading ? "SEARCHING..." : "SEARCH"}
          </button>
        </div>
      </form>

      {/* Error */}
      {error && (
        <div
          style={{
            padding: "14px 18px",
            background: "rgba(204,14,26,0.08)",
            border: "1px solid rgba(204,14,26,0.3)",
            clipPath:
              "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)",
            fontFamily: "var(--font-display)",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#f87171",
            marginBottom: "24px",
          }}
        >
          {error}
        </div>
      )}

      {/* Player result */}
      {player && (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            clipPath:
              "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
            padding: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            {iconSrc ? (
              <div
                style={{
                  position: "relative",
                  width: "72px",
                  height: "72px",
                  flexShrink: 0,
                  clipPath:
                    "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)",
                  overflow: "hidden",
                  background: "var(--surface-2)",
                }}
              >
                <Image
                  src={iconSrc}
                  alt={playerName ?? "Player"}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="72px"
                />
              </div>
            ) : (
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  background: "var(--surface-2)",
                  clipPath:
                    "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "var(--muted)",
                  }}
                >
                  {(playerName ?? "?").charAt(0).toUpperCase()}
                </span>
              </div>
            )}

            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "28px",
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  lineHeight: 1,
                  marginBottom: "4px",
                }}
              >
                {playerName ?? "Unknown"}
              </div>
              {player.uid && (
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "12px",
                    color: "var(--muted)",
                  }}
                >
                  UID: {player.uid}
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "var(--border)",
            }}
          >
            {[
              { label: "Level", value: player.level ?? "—" },
              { label: "Rank", value: player.rank ?? "—" },
              {
                label: "Win Rate",
                value:
                  player.wins && player.matches
                    ? `${Math.round((player.wins / player.matches) * 100)}%`
                    : "—",
              },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  padding: "16px",
                  background: "var(--surface-2)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    marginBottom: "6px",
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "var(--text)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {String(value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
