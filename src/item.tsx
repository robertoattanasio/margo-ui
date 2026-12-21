import { Chevron } from "./chevron.js";
import { ItemClient } from "./item.client.js";
import type { ItemIconProps, ItemLabelProps, ItemProps } from "./item.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";
import { renderElement } from "./render.helper.js";

export const Item = (props: ItemProps) => {
  return <ItemClient {...props} />;
};

Item.Icon = ({ children = <Chevron className="margo-item-chevron" />, className, ...rest }: ItemIconProps) => {
  return (
    <Press.Icon {...rest} className={join("margo-item-icon", className)}>
      {children}
    </Press.Icon>
  );
};

Item.Label = ({ render, children, className, ...rest }: ItemLabelProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: {
      className: join("margo-item-label", className),
      ...rest,
      children: <Press.Label>{children}</Press.Label>,
    },
  });
};
