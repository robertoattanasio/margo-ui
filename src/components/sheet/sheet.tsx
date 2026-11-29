import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { SheetProps, SheetBodyProps, SheetFooterProps } from "./type.js";

export const Sheet = ({ render, placement = "right", className, ...rest }: SheetProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: {
      "data-margo-placement": placement,
      "data-margo-travel": true,
      className: join("margo-sheet", className),
      ...rest,
    },
  });

Sheet.Body = ({ render, className, ...rest }: SheetBodyProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-sheet-body", className), ...rest } });

Sheet.Footer = ({ render, className, ...rest }: SheetFooterProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-sheet-footer", className), ...rest } });
