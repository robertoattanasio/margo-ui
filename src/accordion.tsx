import { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import type {
  AccordionHeaderProps,
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.type.js";
import { joinState } from "./join.helper.js";
import { Press } from "./press.js";

export const Accordion = ({ className, ...rest }: AccordionProps) => {
  return <BaseAccordion.Root {...rest} className={joinState("margo-collapsible-group margo-accordion", className)} />;
};

Accordion.Item = ({ className, ...rest }: AccordionItemProps) => {
  return <BaseAccordion.Item {...rest} className={joinState("margo-collapsible margo-accordion-item", className)} />;
};

Accordion.Header = (props: AccordionHeaderProps) => {
  return <BaseAccordion.Header render={<div />} {...props} />;
};

Accordion.Trigger = ({ active = false, className, ...rest }: AccordionTriggerProps) => {
  return (
    <BaseAccordion.Trigger
      render={<Press className="margo-item" />}
      {...rest}
      data-margo-active={active}
      className={joinState("margo-collapsible-trigger margo-accordion-trigger", className)}
    />
  );
};

Accordion.Panel = ({ className, ...rest }: AccordionPanelProps) => {
  return (
    <BaseAccordion.Panel {...rest} className={joinState("margo-collapsible-panel margo-accordion-panel", className)} />
  );
};
