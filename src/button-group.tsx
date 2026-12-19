import { ButtonGroup as RibButtonGroup } from "rib-ui";

import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";
import { join } from "./join.helper.js";

export const ButtonGroup = ({ className, ...rest }: ButtonGroupProps) => {
  return <RibButtonGroup {...rest} className={join("margo-button-group", className)} />;
};

ButtonGroup.Item = ({ className, ...rest }: ButtonGroupItemProps) => {
  return <RibButtonGroup.Item {...rest} className={join("margo-button-group-item", className)} />;
};
