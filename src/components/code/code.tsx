import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { CodeProps } from "./type.js";

export const Code = ({ render, filled = false, className, ...rest }: CodeProps) =>
  renderElement({
    render,
    fallback: <code />,
    props: { "data-margo-filled": filled, className: join("margo-code", className), ...rest },
  });
