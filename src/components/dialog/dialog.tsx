import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { DialogProps, DialogBodyProps, DialogFooterProps } from "./type.js";

export const Dialog = ({ render, className, ...rest }: DialogProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-dialog", className), ...rest } });

Dialog.Body = ({ render, className, ...rest }: DialogBodyProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-dialog-body", className), ...rest } });

Dialog.Footer = ({ render, className, ...rest }: DialogFooterProps) =>
  renderElement({ render, fallback: <div />, props: { className: join("margo-dialog-footer", className), ...rest } });
