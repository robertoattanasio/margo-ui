import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { CalloutProps, CalloutTitleProps } from "./type.js";

export const Callout = ({ render, className, ...rest }: CalloutProps) =>
  renderElement({ render, fallback: <aside />, props: { className: join("margo-callout", className), ...rest } });

Callout.Title = ({ render, className, ...rest }: CalloutTitleProps) =>
  renderElement({ render, fallback: <span />, props: { className: join("margo-callout-title", className), ...rest } });
