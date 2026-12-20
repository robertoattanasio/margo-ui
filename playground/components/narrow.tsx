import { type ReactNode } from "react";

export const Narrow = ({ children }: { children: ReactNode }) => {
  return (
    <div style={{ width: "12rem", outline: "1px dashed var(--margo-color-muted)", outlineOffset: "0.25rem" }}>
      {children}
    </div>
  );
};
