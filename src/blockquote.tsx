import type { BlockquoteProps } from "./blockquote.type.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Blockquote = ({ render, className, ...rest }: BlockquoteProps) =>
  renderElement({
    render,
    fallback: <blockquote />,
    props: { className: join("margo-blockquote", className), ...rest },
  });
