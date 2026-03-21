import { getRoleColor } from "@/lib/api";

interface RoleBadgeProps {
  role: string;
  size?: "sm" | "md";
}

export function RoleBadge({ role, size = "sm" }: RoleBadgeProps) {
  const color = getRoleColor(role);
  const fontSize = size === "sm" ? "10px" : "12px";
  const padding = size === "sm" ? "2px 8px" : "4px 12px";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding,
        borderRadius: "2px",
        border: `1px solid ${color}50`,
        background: `${color}18`,
        color,
        fontFamily: "var(--font-display)",
        fontSize,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        lineHeight: 1.6,
      }}
    >
      {role}
    </span>
  );
}
