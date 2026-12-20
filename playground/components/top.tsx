import { useState } from "react";

import { Card, Checkbox, Label, Toggle } from "../../index.js";

export const Top = () => {
  return (
    <div style={{ paddingBlock: "1.5rem" }}>
      <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>margo-ui playground</p>
      <Card
        style={{
          position: "fixed",
          top: "1rem",
          right: "1rem",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          padding: "1rem",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <Font />
        <Theme />
      </Card>
    </div>
  );
};

const Font = () => {
  const [font, setFont] = useState("system-ui");

  const choose = (next: string) => {
    setFont(next);
    document.body.style.fontFamily = `${next}, sans-serif`;
  };

  return (
    <div role="radiogroup" aria-label="Font" style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
      <FontOption font="system-ui" checked={font === "system-ui"} onChoose={choose} />
      <FontOption font="Inter" checked={font === "Inter"} onChoose={choose} />
      <FontOption font="Poppins" checked={font === "Poppins"} onChoose={choose} />
      <FontOption font="Montserrat" checked={font === "Montserrat"} onChoose={choose} />
    </div>
  );
};

const FontOption = ({
  font,
  checked,
  onChoose,
}: {
  font: string;
  checked: boolean;
  onChoose: (font: string) => void;
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
      <Label htmlFor={`font-${font}`}>{font}</Label>
      <Checkbox id={`font-${font}`} checked={checked} onChange={() => onChoose(font)} />
    </div>
  );
};

const Theme = () => {
  const [dark, setDark] = useState(true);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
      <Label htmlFor="theme">dark</Label>
      <Toggle
        id="theme"
        checked={dark}
        onChange={(event) => {
          setDark(event.target.checked);
          document.documentElement.classList.toggle("dark", event.target.checked);
        }}
      />
    </div>
  );
};
