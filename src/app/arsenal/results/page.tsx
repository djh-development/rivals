import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arsenal — Last 5 Results",
};

interface Competitor {
  id: string;
  homeAway: "home" | "away";
  winner: boolean;
  team: {
    id: string;
    displayName: string;
    shortDisplayName: string;
    logos: { href: string; rel: string[] }[];
  };
  score?: {
    displayValue: string;
  };
}

interface Match {
  id: string;
  date: string;
  shortName: string;
  venue: string;
  homeTeam: Competitor;
  awayTeam: Competitor;
  result: "W" | "D" | "L";
  arsenalScore: string;
  opponentScore: string;
  opponent: Competitor["team"];
  isHome: boolean;
}

async function getLastFiveResults(): Promise<Match[]> {
  const res = await fetch(
    "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/teams/359/schedule?season=2025&limit=100",
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  const data = await res.json();
  const events: {
    date: string;
    shortName: string;
    competitions: {
      status: { type: { completed: boolean } };
      venue?: { fullName: string };
      competitors: Competitor[];
    }[];
  }[] = data.events ?? [];

  const completed = events.filter(
    (e) => e.competitions[0]?.status?.type?.completed
  );

  const last5 = completed.slice(-5).reverse();

  return last5.map((e) => {
    const comp = e.competitions[0];
    const home = comp.competitors.find((c) => c.homeAway === "home")!;
    const away = comp.competitors.find((c) => c.homeAway === "away")!;
    const arsenal = comp.competitors.find((c) => c.team.id === "359")!;
    const opponent = comp.competitors.find((c) => c.team.id !== "359")!;

    const arsenalScore = arsenal.score?.displayValue ?? "0";
    const opponentScore = opponent.score?.displayValue ?? "0";

    let result: "W" | "D" | "L" = "D";
    if (arsenalScore !== opponentScore) {
      result = arsenal.winner ? "W" : "L";
    }

    return {
      id: e.date,
      date: e.date,
      shortName: e.shortName,
      venue: comp.venue?.fullName ?? "",
      homeTeam: home,
      awayTeam: away,
      result,
      arsenalScore,
      opponentScore,
      opponent: opponent.team,
      isHome: arsenal.homeAway === "home",
    };
  });
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const resultColor: Record<"W" | "D" | "L", string> = {
  W: "#16a34a",
  D: "#ca8a04",
  L: "#EF0107",
};

const resultLabel: Record<"W" | "D" | "L", string> = {
  W: "Win",
  D: "Draw",
  L: "Loss",
};

export default async function ArsenalResultsPage() {
  const matches = await getLastFiveResults();

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "clamp(32px, 5vw, 72px) 24px 80px",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderLeft: "4px solid #EF0107",
          paddingLeft: "20px",
          marginBottom: "48px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#EF0107",
            marginBottom: "8px",
          }}
        >
          Arsenal FC · Premier League
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(40px, 8vw, 80px)",
            fontWeight: 900,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 0.9,
            color: "var(--text)",
          }}
        >
          Last 5
          <br />
          Results
        </h1>
        <a
          href="/arsenal"
          style={{
            display: "inline-block",
            fontFamily: "var(--font-display)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--muted)",
            textDecoration: "none",
            marginTop: "16px",
          }}
        >
          ← Back to Arsenal
        </a>
      </div>

      {/* Matches */}
      {matches.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--muted)",
            fontSize: "15px",
          }}
        >
          No results available right now.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)", border: "1px solid var(--border)", borderRadius: "6px", overflow: "hidden" }}>
          {matches.map((match, i) => {
            const opponentLogo = match.opponent.logos?.find((l) =>
              l.rel.includes("dark")
            ) ?? match.opponent.logos?.[0];

            return (
              <div
                key={match.id}
                style={{
                  background: i % 2 === 0 ? "var(--surface)" : "var(--bg)",
                  padding: "20px 24px",
                  display: "grid",
                  gridTemplateColumns: "48px 1fr auto",
                  gap: "16px",
                  alignItems: "center",
                }}
              >
                {/* Result badge */}
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "6px",
                    background: `${resultColor[match.result]}18`,
                    border: `1px solid ${resultColor[match.result]}40`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "2px",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "22px",
                      fontWeight: 900,
                      letterSpacing: "0.04em",
                      color: resultColor[match.result],
                      lineHeight: 1,
                    }}
                  >
                    {match.result}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: resultColor[match.result],
                      opacity: 0.75,
                    }}
                  >
                    {resultLabel[match.result]}
                  </span>
                </div>

                {/* Match info */}
                <div>
                  {/* Opponent row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "6px",
                    }}
                  >
                    {opponentLogo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={opponentLogo.href}
                        alt={match.opponent.displayName}
                        width={22}
                        height={22}
                        style={{ objectFit: "contain" }}
                      />
                    )}
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(16px, 2.5vw, 20px)",
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "var(--text)",
                      }}
                    >
                      {match.opponent.displayName}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        background: "var(--border)",
                        padding: "2px 7px",
                        borderRadius: "3px",
                      }}
                    >
                      {match.isHome ? "Home" : "Away"}
                    </span>
                  </div>

                  {/* Score */}
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(24px, 4vw, 36px)",
                        fontWeight: 900,
                        letterSpacing: "0.04em",
                        color: "var(--text)",
                        lineHeight: 1,
                      }}
                    >
                      {match.isHome
                        ? `${match.arsenalScore} – ${match.opponentScore}`
                        : `${match.opponentScore} – ${match.arsenalScore}`}
                    </span>
                    {!match.isHome && (
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "12px",
                          color: "var(--muted)",
                        }}
                      >
                        (Arsenal scored {match.arsenalScore})
                      </span>
                    )}
                  </div>
                </div>

                {/* Date + Venue */}
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "13px",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--text)",
                      marginBottom: "4px",
                    }}
                  >
                    {formatDate(match.date)}
                  </div>
                  {match.venue && (
                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "12px",
                        color: "var(--muted)",
                      }}
                    >
                      {match.venue}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Record summary */}
      {matches.length > 0 && (
        <div
          style={{
            marginTop: "32px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "var(--border)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {(["W", "D", "L"] as const).map((r) => {
            const count = matches.filter((m) => m.result === r).length;
            return (
              <div
                key={r}
                style={{
                  background: "var(--surface)",
                  padding: "20px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "40px",
                    fontWeight: 900,
                    color: resultColor[r],
                    letterSpacing: "0.04em",
                    lineHeight: 1,
                  }}
                >
                  {count}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    marginTop: "6px",
                  }}
                >
                  {resultLabel[r]}s
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
