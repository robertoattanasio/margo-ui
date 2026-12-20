import { Chevron, Button as RibButton, renderElement } from "rib-ui";

import { ItemClient } from "./item.client.js";
import type { ItemIconProps, ItemLabelProps, ItemProps } from "./item.type.js";
import { join } from "./join.helper.js";

export const Item = (props: ItemProps) => {
  return <ItemClient {...props} />;
};

Item.Icon = ({ children = <Chevron className="margo-item-chevron" />, className, ...rest }: ItemIconProps) => {
  return (
    <RibButton.Icon {...rest} className={join("margo-item-icon", className)}>
      {children}
    </RibButton.Icon>
  );
};

Item.Label = ({ render, children, className, ...rest }: ItemLabelProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: {
      className: join("margo-item-label", className),
      ...rest,
      children: <RibButton.Label>{children}</RibButton.Label>,
    },
  });
};
