import { Popover as RibPopover } from "rib-ui";

import { join } from "../../utils/join/join.js";
import { Button } from "../button/button.js";

import type { PopoverAnchorProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./type.js";

export const Popover = ({ className, ...rest }: PopoverProps) => (
  <RibPopover {...rest} className={join("margo-popover", className)} />
);

Popover.Anchor = ({ className, ...rest }: PopoverAnchorProps) => (
  <RibPopover.Anchor {...rest} className={join("margo-popover-anchor", className)} />
);

Popover.Trigger = ({ expanded = false, ...rest }: PopoverTriggerProps) => (
  <Button data-trigger="" aria-expanded={expanded} aria-haspopup="dialog" {...rest} />
);

Popover.Content = ({ className, ...rest }: PopoverContentProps) => (
  <RibPopover.Content {...rest} className={join("margo-popover-content", className)} />
);
