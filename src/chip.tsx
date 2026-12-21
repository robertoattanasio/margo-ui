import type { ChipProps } from "./chip.type.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Chip = ({ render, active = false, className, ...rest }: ChipProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-margo-active": active, className: join("margo-chip", className), ...rest },
  });
