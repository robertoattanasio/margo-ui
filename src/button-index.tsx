import { Button as RibButton } from "rib-ui";

import { join } from "./join.helper.js";

import type { ButtonIndexLabelProps, ButtonIndexMarkerProps, ButtonIndexProps } from "./button-index.type.js";

export const ButtonIndex = ({ active = false, className, ...rest }: ButtonIndexProps) => {
  return <RibButton {...rest} data-margo-active={active} className={join("margo-button-index", className)} />;
};

ButtonIndex.Marker = ({ className }: ButtonIndexMarkerProps) => {
  return <span aria-hidden className={join("margo-button-index-marker", className)} />;
};

ButtonIndex.Label = ({ children, className }: ButtonIndexLabelProps) => {
  return <span className={join("margo-button-index-label", className)}>{children}</span>;
};
