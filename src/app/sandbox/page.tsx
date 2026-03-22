import { StatusDashboard } from "@/components/status-dashboard";

export default function SandboxPage() {
  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "80px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 48,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 8vw, 96px)",
            fontWeight: 900,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            lineHeight: 1,
            color: "var(--text)",
          }}
        >
          Sandbox
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "var(--muted)",
            marginTop: "16px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          /sandbox — playground & diagnostics
        </p>
      </div>

      <StatusDashboard />
    </main>
  );
}
