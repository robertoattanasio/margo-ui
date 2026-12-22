import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import { join, joinState } from "./join.helper.js";
import { renderElement } from "./render.helper.js";
import type { SheetBodyProps, SheetFooterProps, SheetProps } from "./sheet.type.js";

export const Sheet = ({ placement = "right", className, ...rest }: SheetProps) => {
  return (
    <BaseDialog.Popup
      {...rest}
      data-margo-placement={placement}
      data-margo-travel
      className={joinState("margo-sheet", className)}
    />
  );
};

Sheet.Body = ({ render, className, ...rest }: SheetBodyProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-sheet-body", className), ...rest },
  });
};

Sheet.Footer = ({ render, className, ...rest }: SheetFooterProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-sheet-footer", className), ...rest },
  });
};
