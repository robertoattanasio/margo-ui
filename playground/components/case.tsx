import { type ReactNode } from "react";

export const Case = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <p style={{ fontSize: "1rem", fontWeight: 600 }}>{title}</p>
        <p style={{ color: "var(--margo-color-muted)", fontSize: "0.8125rem" }}>{description}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem 0.5rem" }}>{children}</div>
    </div>
  );
};
