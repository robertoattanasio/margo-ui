import type { CodeProps } from "./code.type.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Code = ({ render, filled = false, className, ...rest }: CodeProps) =>
  renderElement({
    render,
    fallback: <code />,
    props: { "data-margo-filled": filled, className: join("margo-code", className), ...rest },
  });
