export default function ArsenalPage() {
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
          marginBottom: "56px",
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
          Football Club
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(56px, 10vw, 112px)",
            fontWeight: 900,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 0.9,
            color: "var(--text)",
          }}
        >
          Arsenal
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "16px",
            color: "var(--muted)",
            marginTop: "16px",
            lineHeight: 1.6,
            maxWidth: "600px",
          }}
        >
          Founded in 1886 in Woolwich, south-east London, Arsenal Football Club
          is one of the most storied and successful clubs in English football.
          Now based in north London, the Gunners have spent more seasons in the
          top flight of English football than any other club.
        </p>
      </div>

      {/* Stats strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          borderRadius: "4px",
          overflow: "hidden",
          marginBottom: "56px",
        }}
      >
        {[
          { label: "Founded", value: "1886" },
          { label: "League Titles", value: "13" },
          { label: "FA Cups", value: "14" },
          { label: "Nickname", value: "The Gunners" },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{
              background: "var(--surface)",
              padding: "20px 24px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 900,
                color: "#EF0107",
                letterSpacing: "0.04em",
              }}
            >
              {value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginTop: "4px",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Sections */}
      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        <Section title="History">
          Arsenal were founded as Dial Square by workers at the Woolwich Arsenal
          munitions factory. They became the first club from the south of England
          to join the Football League in 1893 and moved to Highbury in north
          London in 1913 — a move that defined the club's identity for nearly a
          century. Under legendary manager Herbert Chapman in the 1930s, Arsenal
          became the dominant force in English football, winning five league
          titles in eight years and revolutionising the game with tactical
          innovations still used today.
        </Section>

        <Section title="The Invincibles">
          The 2003–04 season stands as Arsenal's greatest achievement. Under
          Arsène Wenger, the club went the entire Premier League season unbeaten
          — 38 games, 26 wins, 12 draws — earning the title "The Invincibles."
          No top-flight English side has matched that feat since. The squad
          featured icons including Thierry Henry, Patrick Vieira, Robert Pires,
          and Ashley Cole, playing a brand of football widely regarded as the
          finest the Premier League has ever seen.
        </Section>

        <Section title="Emirates Stadium">
          After 93 years at Highbury, Arsenal moved to the Emirates Stadium in
          2006. Located in Holloway, just a short walk from their old ground, the
          60,704-capacity stadium is one of the largest in England. Officially
          named after airline sponsor Emirates, the ground was designed to give
          Arsenal the financial power to compete at the highest level of European
          football.
        </Section>

        <Section title="Recent Era">
          Following a difficult transitional period after Wenger's departure in
          2018, Arsenal appointed Mikel Arteta as manager in December 2019.
          Under Arteta, the club has been rebuilt into Premier League title
          contenders, finishing second in 2022–23 and mounting another strong
          challenge in 2023–24. The squad — built around Bukayo Saka, Martin
          Ødegaard, and Declan Rice — plays an aggressive, high-press style that
          has reignited excitement among the club's vast global fanbase.
        </Section>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px, 3vw, 32px)",
          fontWeight: 900,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--text)",
          marginBottom: "16px",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          color: "var(--muted)",
          lineHeight: 1.8,
          maxWidth: "720px",
        }}
      >
        {children}
      </p>
    </div>
  );
}
