import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import type { DialogBodyProps, DialogFooterProps, DialogProps } from "./dialog.type.js";
import { join, joinState } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Dialog = ({ className, ...rest }: DialogProps) => {
  return <BaseDialog.Popup {...rest} className={joinState("margo-dialog", className)} />;
};

Dialog.Body = ({ render, className, ...rest }: DialogBodyProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-dialog-body", className), ...rest },
  });
};

Dialog.Footer = ({ render, className, ...rest }: DialogFooterProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-dialog-footer", className), ...rest },
  });
};
