import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { StatusDashboard } from "@/components/status-dashboard";

async function authenticate(formData: FormData) {
  "use server";
  const entered = formData.get("password") as string;
  const expected = process.env.SANDBOX_PASSWORD;

  if (expected && entered === expected) {
    const cookieStore = await cookies();
    cookieStore.set("sandbox_auth", "1", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/sandbox",
      sameSite: "lax",
    });
  }

  redirect("/sandbox");
}

export default async function SandboxPage() {
  const cookieStore = await cookies();
  const auth = cookieStore.get("sandbox_auth");
  const isAuthed = !!process.env.SANDBOX_PASSWORD && auth?.value === "1";

  if (!isAuthed) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <form action={authenticate} style={{ width: "100%", maxWidth: 320 }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: 12,
            }}
          >
            Sandbox — Enter Password
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="password"
              name="password"
              autoFocus
              required
              style={{
                flex: 1,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 4,
                padding: "10px 14px",
                fontFamily: "var(--font-body)",
                fontSize: 14,
                color: "var(--text)",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                background: "var(--red)",
                border: "none",
                borderRadius: 4,
                padding: "10px 18px",
                fontFamily: "var(--font-display)",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Enter
            </button>
          </div>
        </form>
      </main>
    );
  }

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
