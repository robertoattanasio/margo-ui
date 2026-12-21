import { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.type.js";
import { Item } from "./item.js";
import { join } from "./join.helper.js";

export const Accordion = ({ className, ...rest }: AccordionProps) => {
  return <BaseAccordion.Root {...rest} className={join("margo-collapsible-group margo-accordion", className)} />;
};

Accordion.Item = ({ className, ...rest }: AccordionItemProps) => {
  return <BaseAccordion.Item {...rest} className={join("margo-collapsible margo-accordion-item", className)} />;
};

Accordion.Trigger = ({ className, ...rest }: AccordionTriggerProps) => {
  return (
    <BaseAccordion.Header render={<div />}>
      <BaseAccordion.Trigger
        render={<Item {...rest} className={join("margo-collapsible-trigger margo-accordion-trigger", className)} />}
      />
    </BaseAccordion.Header>
  );
};

Accordion.Content = ({ className, ...rest }: AccordionContentProps) => {
  return (
    <BaseAccordion.Panel {...rest} className={join("margo-collapsible-content margo-accordion-content", className)} />
  );
};
