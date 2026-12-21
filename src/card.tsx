import type { CardProps } from "./card.type.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Card = ({ render, className, ...rest }: CardProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-card", className), ...rest } });
