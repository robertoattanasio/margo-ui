import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { CardProps } from "./type.js";

export const Card = ({ render, className, ...rest }: CardProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-card", className), ...rest } });
