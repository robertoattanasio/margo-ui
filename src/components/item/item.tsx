import { Button as RibButton, Chevron } from "rib-ui";

import { join } from "../../utils/join/join.js";
import { ItemClient } from "./item-client.js";

import type { ItemIconProps, ItemLabelProps, ItemProps } from "./type.js";

export const Item = (props: ItemProps) => <ItemClient {...props} />;

Item.Icon = ({ children = <Chevron className="margo-item-chevron" />, className }: ItemIconProps) => (
  <RibButton.Icon className={join("margo-item-icon", className)}>{children}</RibButton.Icon>
);

Item.Label = ({ children, className }: ItemLabelProps) => (
  <span className={join("margo-item-label", className)}>
    <RibButton.Label>{children}</RibButton.Label>
  </span>
);
