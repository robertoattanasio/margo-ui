import { Progress } from "@base-ui/react/progress";
import type { CSSProperties } from "react";

import { join } from "./join.helper.js";
import { progressBarDefaultFill } from "./progress-bar.constant.js";
import type { ProgressBarProps } from "./progress-bar.type.js";

export const ProgressBar = ({
  value,
  animate = true,
  delay,
  fill = progressBarDefaultFill,
  style,
  className,
  ...rest
}: ProgressBarProps) => {
  return (
    <Progress.Root
      {...rest}
      value={value ?? null}
      data-margo-animate={animate}
      style={
        {
          ...style,
          "--margo-progress-bar-fill": fill,
          ...(delay != null && {
            "--margo-progress-bar-delay": typeof delay === "number" ? `${delay}ms` : delay,
          }),
        } as CSSProperties
      }
      className={join("margo-progress-bar", className)}
    >
      <Progress.Indicator className="margo-progress-bar-indicator" />
    </Progress.Root>
  );
};
