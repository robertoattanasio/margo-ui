import type { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import type { MargoBusyProps } from "./base.type.js";
import type { ItemOwnProps } from "./item.type.js";

export type AccordionProps = BaseAccordion.Root.Props;

export type AccordionItemProps = BaseAccordion.Item.Props;

export type AccordionHeaderProps = BaseAccordion.Header.Props;

export type AccordionTriggerProps = BaseAccordion.Trigger.Props & ItemOwnProps & MargoBusyProps;

export type AccordionPanelProps = BaseAccordion.Panel.Props;
