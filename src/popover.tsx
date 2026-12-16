import { Popover as RibPopover } from "rib-ui";

import { join } from "./join.helper.js";
import { Button } from "./button.js";

import type { PopoverAnchorProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./popover.type.js";

export const Popover = ({ className, ...rest }: PopoverProps) => {
  return <RibPopover {...rest} className={join("margo-popover", className)} />;
};

Popover.Anchor = ({ className, ...rest }: PopoverAnchorProps) => {
  return <RibPopover.Anchor {...rest} className={join("margo-popover-anchor", className)} />;
};

Popover.Trigger = ({ expanded = false, render, type, disabled, ...rest }: PopoverTriggerProps) => {
  return (
    <Button
      {...rest}
      disabled={disabled}
      render={<RibPopover.Trigger expanded={expanded} render={render} type={type} disabled={disabled} />}
    />
  );
};

Popover.Content = ({ className, ...rest }: PopoverContentProps) => {
  return <RibPopover.Content {...rest} className={join("margo-popover-content", className)} />;
};
