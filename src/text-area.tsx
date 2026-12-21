import { Field } from "@base-ui/react/field";

import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";
import type { TextAreaControlProps, TextAreaProps } from "./text-area.type.js";

export const TextArea = ({ render, active = false, className, ...rest }: TextAreaProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { "data-margo-active": active, className: join("margo-text-area", className), ...rest },
  });
};

TextArea.Control = ({ busy = false, readOnly = false, rows = 4, className, ...rest }: TextAreaControlProps) => {
  return (
    <Field.Control
      render={<textarea {...rest} readOnly={readOnly || busy} aria-busy={busy || undefined} rows={rows} />}
      className={join("margo-text-area-control", className)}
    />
  );
};
