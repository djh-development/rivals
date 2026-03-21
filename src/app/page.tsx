import { getHeroes } from "@/lib/api";
import { HeroGrid } from "@/components/hero-grid";

export default async function HomePage() {
  const heroes = await getHeroes();
  const hasKey = !!process.env.MARVEL_RIVALS_API_KEY;

  return (
    <main
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "56px 24px 80px",
      }}
    >
      {/* Page header */}
      <header style={{ marginBottom: "52px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "10px",
            fontFamily: "var(--font-display)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--red)",
          }}
        >
          <div
            style={{ width: "28px", height: "1px", background: "var(--red)" }}
          />
          TACTICAL ROSTER
          <div
            style={{ width: "28px", height: "1px", background: "var(--red)" }}
          />
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(44px, 7vw, 88px)",
            fontWeight: 900,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            lineHeight: 0.95,
            color: "var(--text)",
          }}
        >
          CHOOSE YOUR
          <br />
          <span
            style={{
              color: "var(--red)",
              WebkitTextStroke: "1px var(--red)",
            }}
          >
            HERO
          </span>
        </h1>
      </header>

      {/* API key notice */}
      {!hasKey && (
        <div
          style={{
            marginBottom: "36px",
            padding: "16px 20px",
            background: "rgba(204,14,26,0.07)",
            border: "1px solid rgba(204,14,26,0.25)",
            clipPath:
              "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)",
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "#f87171",
            lineHeight: 1.6,
          }}
        >
          <strong
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "0.08em",
              fontSize: "13px",
            }}
          >
            API KEY REQUIRED —{" "}
          </strong>
          Add{" "}
          <code
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: "1px 6px",
              borderRadius: "2px",
              fontSize: "13px",
            }}
          >
            MARVEL_RIVALS_API_KEY
          </code>{" "}
          to your environment to load hero data. Get yours at{" "}
          <a
            href="https://marvelrivalsapi.com/login"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--red)", textDecoration: "underline" }}
          >
            marvelrivalsapi.com
          </a>
          .
        </div>
      )}

      {/* Hero roster */}
      {heroes.length > 0 ? (
        <HeroGrid heroes={heroes} />
      ) : hasKey ? (
        <div
          style={{
            textAlign: "center",
            padding: "100px 0",
            fontFamily: "var(--font-display)",
            color: "var(--muted)",
            letterSpacing: "0.12em",
            fontSize: "16px",
          }}
        >
          LOADING INTEL...
        </div>
      ) : (
        /* Empty preview grid placeholder */
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
            gap: "10px",
            opacity: 0.15,
          }}
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "3/4",
                background: "var(--surface)",
                clipPath:
                  "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)",
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
