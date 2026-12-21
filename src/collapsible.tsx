import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";

import type {
  CollapsibleContentProps,
  CollapsibleGroupProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./collapsible.type.js";
import { Item } from "./item.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Collapsible = ({ className, ...rest }: CollapsibleProps) => {
  return <BaseCollapsible.Root {...rest} className={join("margo-collapsible", className)} />;
};

Collapsible.Trigger = ({ className, ...rest }: CollapsibleTriggerProps) => {
  return (
    <BaseCollapsible.Trigger render={<Item {...rest} className={join("margo-collapsible-trigger", className)} />} />
  );
};

Collapsible.Content = ({ className, ...rest }: CollapsibleContentProps) => {
  return <BaseCollapsible.Panel {...rest} className={join("margo-collapsible-content", className)} />;
};

Collapsible.Group = ({ render, className, ...rest }: CollapsibleGroupProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-collapsible-group", className), ...rest },
  });
};
