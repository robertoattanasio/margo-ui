import { Popover as RibPopover } from "rib-ui";

import { join } from "../../utils/join/join.js";
import { Button } from "../button/button.js";

import type { PopoverAnchorProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./type.js";

export const Popover = ({ className, ...rest }: PopoverProps) => {
  return <RibPopover {...rest} className={join("margo-popover", className)} />;
};

Popover.Anchor = ({ className, ...rest }: PopoverAnchorProps) => {
  return <RibPopover.Anchor {...rest} className={join("margo-popover-anchor", className)} />;
};

Popover.Trigger = ({ expanded = false, ...rest }: PopoverTriggerProps) => {
  return <Button {...rest} render={<RibPopover.Trigger expanded={expanded} />} />;
};

Popover.Content = ({ className, ...rest }: PopoverContentProps) => {
  return <RibPopover.Content {...rest} className={join("margo-popover-content", className)} />;
};
