import { renderElement } from "rib-ui";

import type { DialogBodyProps, DialogFooterProps, DialogProps } from "./dialog.type.js";
import { join } from "./join.helper.js";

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
