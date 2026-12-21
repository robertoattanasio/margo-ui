import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { join } from "./join.helper.js";
import type { TooltipContentProps, TooltipProps, TooltipTriggerProps } from "./tooltip.type.js";

export const Tooltip = (props: TooltipProps) => {
  return <BaseTooltip.Root {...props} />;
};

Tooltip.Trigger = ({ delay = 400, className, ...rest }: TooltipTriggerProps) => {
  return <BaseTooltip.Trigger {...rest} delay={delay} className={join("margo-tooltip-trigger", className)} />;
};

Tooltip.createHandle = BaseTooltip.createHandle;

Tooltip.Content = ({ placement = "top", className, ...rest }: TooltipContentProps) => {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner side={placement} sideOffset={6} className="margo-tooltip">
        <BaseTooltip.Popup {...rest} className={join("margo-tooltip-content", className)} />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
};
