"use client";

import { useEffect, useState } from "react";

type TelegramStatus = {
  ok: boolean;
  bot?: { username: string; first_name: string };
  webhook?: { url: string; pending_update_count: number; last_error_message?: string };
  error?: string;
  checkedAt?: string;
};

type HeartbeatStatus = {
  alive: boolean;
  lastSeen: string | null;
  note: string | null;
  checkedAt?: string;
};

function secondsAgo(iso: string | null): string {
  if (!iso) return "never";
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

function Dot({ status }: { status: "green" | "yellow" | "red" }) {
  const colors = {
    green: "#22c55e",
    yellow: "#eab308",
    red: "#ef4444",
  };
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: colors[status],
        boxShadow: `0 0 6px ${colors[status]}`,
        flexShrink: 0,
      }}
    />
  );
}

function Row({
  label,
  status,
  detail,
}: {
  label: string;
  status: "green" | "yellow" | "red";
  detail: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <Dot status={status} />
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--text)",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 12,
            color: "var(--muted)",
            marginTop: 2,
          }}
        >
          {detail}
        </div>
      </div>
    </div>
  );
}

export function StatusDashboard() {
  const [telegram, setTelegram] = useState<TelegramStatus | null>(null);
  const [heartbeat, setHeartbeat] = useState<HeartbeatStatus | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const refresh = async () => {
    const [tRes, hRes] = await Promise.allSettled([
      fetch("/api/status/telegram").then((r) => r.json()),
      fetch("/api/status/heartbeat").then((r) => r.json()),
    ]);
    if (tRes.status === "fulfilled") setTelegram(tRes.value);
    if (hRes.status === "fulfilled") setHeartbeat(hRes.value);
    setLastRefresh(new Date());
  };

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 30_000);
    return () => clearInterval(id);
  }, []);

  const telegramStatus = (): "green" | "yellow" | "red" => {
    if (!telegram) return "yellow";
    if (!telegram.ok) return "red";
    if (telegram.webhook?.last_error_message) return "yellow";
    return "green";
  };

  const telegramDetail = (): string => {
    if (!telegram) return "Checking…";
    if (telegram.error) return telegram.error;
    if (!telegram.ok) return "Bot unreachable";
    const name = telegram.bot ? `@${telegram.bot.username}` : "Connected";
    const pending = telegram.webhook?.pending_update_count;
    const err = telegram.webhook?.last_error_message;
    return [name, pending != null && `${pending} pending`, err && `⚠ ${err}`]
      .filter(Boolean)
      .join(" · ");
  };

  const claudeStatus = (): "green" | "yellow" | "red" => {
    if (!heartbeat) return "yellow";
    if (!heartbeat.lastSeen) return "red";
    const diff = (Date.now() - new Date(heartbeat.lastSeen).getTime()) / 1000;
    if (diff < 120) return "green";
    if (diff < 300) return "yellow";
    return "red";
  };

  const claudeDetail = (): string => {
    if (!heartbeat) return "Checking…";
    if (!heartbeat.lastSeen) return "No heartbeat received yet";
    return `Last seen ${secondsAgo(heartbeat.lastSeen)}${heartbeat.note ? ` · ${heartbeat.note}` : ""}`;
  };

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 4,
        padding: "24px 28px",
        width: "100%",
        maxWidth: 480,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 4,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          Connection Status
        </span>
        <button
          onClick={refresh}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--muted)",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          Refresh
        </button>
      </div>

      <div style={{ borderTop: "1px solid var(--border)" }}>
        <Row
          label="Telegram Bot"
          status={telegramStatus()}
          detail={telegramDetail()}
        />
        <Row
          label="Claude Session"
          status={claudeStatus()}
          detail={claudeDetail()}
        />
      </div>

      <div
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 11,
          color: "var(--muted)",
          marginTop: 16,
          opacity: 0.6,
        }}
      >
        Auto-refreshes every 30s · Last: {lastRefresh.toLocaleTimeString()}
      </div>
    </div>
  );
}
