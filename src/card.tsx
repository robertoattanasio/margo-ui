import { renderElement } from "rib-ui";

import { join } from "./join.helper.js";

import type { CardProps } from "./card.type.js";

export const Card = ({ render, className, ...rest }: CardProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-card", className), ...rest } });
