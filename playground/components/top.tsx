import { useState } from "react";

import { Label, Toggle } from "../../index.js";

export const Top = () => {
  return (
    <header data-og="grid" style={{ position: "sticky", top: 0, zIndex: 9999, userSelect: "none" }}>
      <div
        data-og-col="1/13"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "4.5rem" }}
      >
        <span
          style={{
            flex: 1,
            height: "1px",
            marginRight: "0.75rem",
            backgroundColor: "color-mix(in oklab, var(--margo-color-muted) 50%, transparent)",
          }}
        />
        <Theme />
      </div>
    </header>
  );
};

const Theme = () => {
  const [dark, setDark] = useState(true);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <Label htmlFor="theme">dark</Label>
      <Toggle
        id="theme"
        checked={dark}
        onCheckedChange={(checked) => {
          setDark(checked);
          document.documentElement.classList.toggle("dark", checked);
        }}
      />
    </div>
  );
};
