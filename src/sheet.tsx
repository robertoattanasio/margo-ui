import { renderElement } from "rib-ui";

import { join } from "./join.helper.js";

import type { SheetProps, SheetBodyProps, SheetFooterProps } from "./sheet.type.js";

export const Sheet = ({ render, placement = "right", className, ...rest }: SheetProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: {
      "data-margo-placement": placement,
      "data-margo-travel": true,
      "data-layer-exit": "",
      className: join("margo-sheet", className),
      ...rest,
    },
  });

Sheet.Body = ({ render, className, ...rest }: SheetBodyProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-sheet-body", className), ...rest } });

Sheet.Footer = ({ render, className, ...rest }: SheetFooterProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-sheet-footer", className), ...rest } });
