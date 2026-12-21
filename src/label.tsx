import { join } from "./join.helper.js";
import type { LabelProps } from "./label.type.js";
import { renderElement } from "./render.helper.js";

export const Label = ({ render, disabled = false, spaced = false, className, ...rest }: LabelProps) =>
  renderElement({
    render,
    fallback: <label />,
    props: {
      "data-margo-disabled": disabled,
      "data-margo-spaced": spaced,
      className: join("margo-label", className),
      ...rest,
    },
  });
