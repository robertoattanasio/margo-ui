import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { ChipProps } from "./type.js";

export const Chip = ({ render, active = false, className, ...rest }: ChipProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-margo-active": active, className: join("margo-chip", className), ...rest },
  });
