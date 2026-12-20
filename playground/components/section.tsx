import { type ReactNode } from "react";

export const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) => {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        paddingBlock: "2.5rem",
        borderTop: "var(--margo-border) solid var(--margo-color-border)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>{title}</p>
        <p style={{ color: "var(--margo-color-muted)", fontSize: "0.9375rem" }}>{description}</p>
      </div>
      {children}
    </section>
  );
};
