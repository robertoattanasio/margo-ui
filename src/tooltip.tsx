import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { joinState } from "./join.helper.js";
import type { TooltipPopupProps, TooltipPositionerProps, TooltipProps, TooltipTriggerProps } from "./tooltip.type.js";

export const Tooltip = (props: TooltipProps) => {
  return <BaseTooltip.Root {...props} />;
};

Tooltip.Provider = BaseTooltip.Provider;

Tooltip.Trigger = ({ className, ...rest }: TooltipTriggerProps) => {
  return <BaseTooltip.Trigger {...rest} className={joinState("margo-tooltip-trigger", className)} />;
};

Tooltip.Portal = BaseTooltip.Portal;

Tooltip.Positioner = ({ className, ...rest }: TooltipPositionerProps) => {
  return (
    <BaseTooltip.Positioner
      side="top"
      sideOffset={6}
      {...rest}
      className={joinState("margo-tooltip-positioner", className)}
    />
  );
};

Tooltip.Popup = ({ className, ...rest }: TooltipPopupProps) => {
  return <BaseTooltip.Popup {...rest} className={joinState("margo-tooltip", className)} />;
};

Tooltip.Arrow = BaseTooltip.Arrow;

Tooltip.Viewport = BaseTooltip.Viewport;

Tooltip.createHandle = BaseTooltip.createHandle;
