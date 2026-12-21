import type { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import type { ItemProps } from "./item.type.js";

export type AccordionProps = Omit<BaseAccordion.Root.Props<string>, "className" | "render"> & {
  className?: string;
};

export type AccordionItemProps = Omit<BaseAccordion.Item.Props, "className" | "render" | "value"> & {
  value?: string;
  className?: string;
};

export type AccordionTriggerProps = Omit<ItemProps, "render">;

export type AccordionContentProps = Omit<BaseAccordion.Panel.Props, "className" | "render"> & {
  className?: string;
};
