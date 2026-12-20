import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../margo.css";
import { Playground } from "./playground.js";

import.meta.glob("../src/*.css", { eager: true });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
