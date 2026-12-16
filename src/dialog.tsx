import { renderElement } from "rib-ui";

import { join } from "./join.helper.js";

import type { DialogProps, DialogBodyProps, DialogFooterProps } from "./dialog.type.js";

export const Dialog = ({ render, className, ...rest }: DialogProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-layer-exit": "", className: join("margo-dialog", className), ...rest },
  });

Dialog.Body = ({ render, className, ...rest }: DialogBodyProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-dialog-body", className), ...rest } });

Dialog.Footer = ({ render, className, ...rest }: DialogFooterProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-dialog-footer", className), ...rest } });
