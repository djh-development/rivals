"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Hero } from "@/lib/types";
import { heroImage, getRoleColor } from "@/lib/api";
import { RoleBadge } from "./role-badge";

export function HeroCard({ hero }: { hero: Hero }) {
  const [hovered, setHovered] = useState(false);
  const imgSrc = heroImage(hero.imageUrl ?? hero.hero_icon);
  const roleColor = getRoleColor(hero.role ?? "");
  const slug = hero.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return (
    <Link href={`/heroes/${slug}`} style={{ textDecoration: "none" }}>
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          aspectRatio: "3/4",
          background: "var(--surface)",
          clipPath:
            "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)",
          overflow: "hidden",
          cursor: "pointer",
          transform: hovered ? "translateY(-5px) scale(1.02)" : "none",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          boxShadow: hovered
            ? `0 16px 48px ${roleColor}25, 0 4px 16px rgba(0,0,0,0.6)`
            : "0 2px 8px rgba(0,0,0,0.4)",
        }}
      >
        {/* Role-colored top border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: roleColor,
            zIndex: 3,
          }}
        />

        {/* Top-right corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "14px",
            height: "14px",
            background: roleColor,
            clipPath: "polygon(0 0, 100% 0, 100% 100%)",
            zIndex: 4,
            opacity: hovered ? 1 : 0.7,
            transition: "opacity 0.2s ease",
          }}
        />

        {/* Hero image */}
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={hero.name}
            fill
            style={{
              objectFit: "cover",
              objectPosition: "top center",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.4s ease",
            }}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 200px"
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(160deg, var(--surface-2), var(--surface))`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "56px",
                fontWeight: 900,
                color: `${roleColor}30`,
                letterSpacing: "0.02em",
              }}
            >
              {hero.name.charAt(0)}
            </span>
          </div>
        )}

        {/* Bottom text overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background:
              "linear-gradient(to top, rgba(7,8,12,0.97) 0%, rgba(7,8,12,0.65) 55%, transparent 100%)",
            padding: "28px 12px 12px",
            zIndex: 2,
          }}
        >
          <RoleBadge role={hero.role ?? "Unknown"} />
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "17px",
              fontWeight: 800,
              color: "var(--text)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.1,
              marginTop: "5px",
            }}
          >
            {hero.name}
          </div>
          {hero.alias && (
            <div
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                color: "var(--muted)",
                marginTop: "2px",
              }}
            >
              {hero.alias}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
