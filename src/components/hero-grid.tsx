"use client";

import { useState } from "react";
import type { Hero } from "@/lib/types";
import { HeroCard } from "./hero-card";

const ROLES = ["All", "Duelist", "Vanguard", "Strategist"] as const;

function roleFilterColor(role: string) {
  if (role === "Duelist") return "#e53e3e";
  if (role === "Vanguard") return "#4299e1";
  if (role === "Strategist") return "#48bb78";
  return "var(--red)";
}

export function HeroGrid({ heroes }: { heroes: Hero[] }) {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? heroes
      : heroes.filter((h) =>
          (h.role ?? "").toLowerCase().includes(active.toLowerCase())
        );

  return (
    <div>
      {/* Filter bar */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "36px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {ROLES.map((role) => {
          const isActive = active === role;
          const color = roleFilterColor(role);
          const count =
            role === "All"
              ? heroes.length
              : heroes.filter((h) =>
                  (h.role ?? "").toLowerCase().includes(role.toLowerCase())
                ).length;

          return (
            <button
              key={role}
              onClick={() => setActive(role)}
              style={{
                padding: "8px 20px",
                background: isActive ? `${color}18` : "transparent",
                border: `1px solid ${isActive ? color : "var(--border)"}`,
                color: isActive ? color : "var(--muted)",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                clipPath:
                  "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 0 100%)",
                transition: "all 0.15s ease",
              }}
            >
              {role}
              <span
                style={{
                  marginLeft: "6px",
                  opacity: 0.55,
                  fontSize: "11px",
                  fontWeight: 600,
                }}
              >
                {count}
              </span>
            </button>
          );
        })}

        <div
          style={{
            marginLeft: "auto",
            fontFamily: "var(--font-display)",
            fontSize: "12px",
            color: "var(--muted)",
            letterSpacing: "0.1em",
            alignSelf: "center",
          }}
        >
          {filtered.length} HEROES
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
            gap: "10px",
          }}
        >
          {filtered.map((hero) => (
            <HeroCard key={hero.id ?? hero.name} hero={hero} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "80px 0",
            fontFamily: "var(--font-display)",
            color: "var(--muted)",
            letterSpacing: "0.1em",
            fontSize: "15px",
          }}
        >
          NO HEROES FOUND
        </div>
      )}
    </div>
  );
}
