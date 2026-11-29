import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { BlockquoteProps } from "./type.js";

export const Blockquote = ({ render, className, ...rest }: BlockquoteProps) =>
  renderElement({
    render,
    fallback: <blockquote />,
    props: { className: join("margo-blockquote", className), ...rest },
  });
