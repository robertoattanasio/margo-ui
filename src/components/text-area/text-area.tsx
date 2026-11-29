import { TextArea as RibTextArea } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { TextAreaControlProps, TextAreaProps } from "./type.js";

export const TextArea = ({ active = false, className, ...rest }: TextAreaProps) => (
  <RibTextArea {...rest} data-margo-active={active} className={join("margo-text-area", className)} />
);

TextArea.Control = ({ rows = 4, className, ...rest }: TextAreaControlProps) => (
  <RibTextArea.Control {...rest} rows={rows} className={join("margo-text-area-control", className)} />
);
