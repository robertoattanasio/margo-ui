import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";

import type {
  CollapsibleGroupProps,
  CollapsiblePanelProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./collapsible.type.js";
import { Item } from "./item.js";
import { join, joinState } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Collapsible = ({ className, ...rest }: CollapsibleProps) => {
  return <BaseCollapsible.Root {...rest} className={joinState("margo-collapsible", className)} />;
};

Collapsible.Trigger = ({ className, ...rest }: CollapsibleTriggerProps) => {
  return (
    <BaseCollapsible.Trigger
      render={<Item />}
      {...rest}
      className={joinState("margo-collapsible-trigger", className)}
    />
  );
};

Collapsible.Panel = ({ className, ...rest }: CollapsiblePanelProps) => {
  return <BaseCollapsible.Panel {...rest} className={joinState("margo-collapsible-panel", className)} />;
};

Collapsible.Group = ({ render, className, ...rest }: CollapsibleGroupProps) => {
  return renderElement({
    render,
    fallback: <div />,
    props: { className: join("margo-collapsible-group", className), ...rest },
  });
};
