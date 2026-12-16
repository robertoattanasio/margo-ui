import { TextArea as RibTextArea } from "rib-ui";

import { join } from "./join.helper.js";

import type { TextAreaControlProps, TextAreaProps } from "./text-area.type.js";

export const TextArea = ({ active = false, className, ...rest }: TextAreaProps) => {
  return <RibTextArea {...rest} data-margo-active={active} className={join("margo-text-area", className)} />;
};

TextArea.Control = ({ rows = 4, className, ...rest }: TextAreaControlProps) => {
  return <RibTextArea.Control {...rest} rows={rows} className={join("margo-text-area-control", className)} />;
};
