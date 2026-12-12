import { Tooltip as RibTooltip } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { TooltipContentProps, TooltipProps } from "./type.js";

export const Tooltip = ({ className, ...rest }: TooltipProps) => {
  return <RibTooltip {...rest} className={join("margo-tooltip", className)} />;
};

Tooltip.Content = ({ className, ...rest }: TooltipContentProps) => {
  return <RibTooltip.Content {...rest} className={join("margo-tooltip-content", className)} />;
};
