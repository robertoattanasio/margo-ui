import { Popover as BasePopover } from "@base-ui/react/popover";

import { Button } from "./button.js";
import { join } from "./join.helper.js";
import type { PopoverCloseProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./popover.type.js";

export const Popover = (props: PopoverProps) => {
  return <BasePopover.Root {...props} />;
};

Popover.Trigger = ({ handle, payload, ...rest }: PopoverTriggerProps) => {
  return <BasePopover.Trigger handle={handle} payload={payload} render={<Button {...rest} />} />;
};

Popover.createHandle = BasePopover.createHandle;

Popover.Content = ({ placement = "bottom", align = "center", className, ...rest }: PopoverContentProps) => {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner side={placement} align={align} sideOffset={4} className="margo-popover-positioner">
        <BasePopover.Popup className="margo-popover">
          <div {...rest} className={join("margo-popover-content", className)} />
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
};

Popover.Close = (props: PopoverCloseProps) => {
  return <BasePopover.Close render={<Button {...props} />} />;
};
