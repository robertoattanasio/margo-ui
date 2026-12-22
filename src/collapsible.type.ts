import type { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";
import type { ItemOwnProps } from "./item.type.js";

export type CollapsibleProps = BaseCollapsible.Root.Props;

export type CollapsibleTriggerProps = BaseCollapsible.Trigger.Props & ItemOwnProps & MargoBusyProps;

export type CollapsiblePanelProps = BaseCollapsible.Panel.Props;

export type CollapsibleGroupProps = ComponentProps<"div"> & MargoProps;
