import Link from "next/link";

export function Navbar() {
  return (
    <nav
      style={{
        background: "rgba(7,8,12,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(204,14,26,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
          height: "58px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
            <polygon
              points="11,0 22,7 22,19 11,26 0,19 0,7"
              fill="#cc0e1a"
              opacity="0.9"
            />
            <polygon points="11,4 18,8 18,18 11,22 4,18 4,8" fill="#07080c" />
            <polygon
              points="11,8 15,11 15,17 11,20 7,17 7,11"
              fill="#cc0e1a"
              opacity="0.6"
            />
          </svg>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 900,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--text)",
            }}
          >
            MARVEL{" "}
            <span style={{ color: "var(--red)" }}>RIVALS</span>
          </span>
        </Link>

        {/* Nav links */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
        >
          {[
            { href: "/", label: "Heroes" },
            { href: "/player", label: "Player Lookup" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
                textDecoration: "none",
                transition: "color 0.15s ease",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom red line accent */}
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(to right, transparent, var(--red), transparent)",
          opacity: 0.5,
        }}
      />
    </nav>
  );
}
