import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHeroes, heroImage, getRoleColor } from "@/lib/api";
import { RoleBadge } from "@/components/role-badge";

export default async function HeroPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const name = decodeURIComponent(id);

  // Find hero from the full list — avoids relying on an uncertain per-hero endpoint
  const heroes = await getHeroes();
  const hero = heroes.find(
    (h) => h.name.toLowerCase() === name.toLowerCase()
  );
  if (!hero) notFound();

  const imgSrc = heroImage(hero.imageUrl ?? hero.hero_icon);
  const roleColor = getRoleColor(hero.role ?? "");

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "48px 24px 80px",
      }}
    >
      {/* Back link */}
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-display)",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--muted)",
          textDecoration: "none",
          marginBottom: "48px",
        }}
      >
        <span style={{ fontSize: "16px" }}>←</span> All Heroes
      </Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "clamp(220px, 28vw, 340px) 1fr",
          gap: "56px",
          alignItems: "start",
        }}
      >
        {/* Portrait */}
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            clipPath:
              "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
            overflow: "hidden",
            background: "var(--surface)",
            boxShadow: `0 20px 60px ${roleColor}20`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: roleColor,
              zIndex: 2,
            }}
          />
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={hero.name}
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
              priority
              sizes="(max-width: 768px) 80vw, 340px"
            />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `linear-gradient(160deg, var(--surface-2), var(--surface))`,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "80px",
                  fontWeight: 900,
                  color: `${roleColor}30`,
                }}
              >
                {hero.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <RoleBadge role={hero.role ?? "Unknown"} size="md" />

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 900,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 0.95,
              marginTop: "12px",
              marginBottom: "6px",
              color: "var(--text)",
            }}
          >
            {hero.name}
          </h1>

          {hero.alias && (
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "var(--muted)",
                marginBottom: "32px",
              }}
            >
              {hero.alias}
            </p>
          )}

          {/* Stats row */}
          {(hero.attack_type || hero.difficulty !== undefined) && (
            <div
              style={{
                display: "flex",
                gap: "32px",
                marginBottom: "36px",
                flexWrap: "wrap",
              }}
            >
              {hero.attack_type && (
                <StatChip
                  label="Attack Type"
                  value={
                    Array.isArray(hero.attack_type)
                      ? hero.attack_type.join(" / ")
                      : String(hero.attack_type)
                  }
                />
              )}
              {hero.difficulty !== undefined && (
                <StatChip
                  label="Difficulty"
                  value={
                    "★".repeat(hero.difficulty ?? 1) +
                    "☆".repeat(Math.max(0, 3 - (hero.difficulty ?? 1)))
                  }
                />
              )}
            </div>
          )}

          {hero.lore && (
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "var(--muted)",
                lineHeight: 1.75,
                maxWidth: "600px",
                marginBottom: "48px",
                borderLeft: `2px solid ${roleColor}50`,
                paddingLeft: "16px",
              }}
            >
              {hero.lore}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: "4px",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: "var(--text)",
        }}
      >
        {value}
      </div>
    </div>
  );
}
