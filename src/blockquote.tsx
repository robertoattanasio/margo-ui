import { renderElement } from "rib-ui";

import { join } from "./join.helper.js";

import type { BlockquoteProps } from "./blockquote.type.js";

export const Blockquote = ({ render, className, ...rest }: BlockquoteProps) =>
  renderElement({
    render,
    fallback: <blockquote />,
    props: { className: join("margo-blockquote", className), ...rest },
  });
