import { Progress } from "@base-ui/react/progress";
import type { CSSProperties } from "react";

import { joinState } from "./join.helper.js";
import { progressBarDefaultFill } from "./progress-bar.constant.js";
import type { ProgressBarIndicatorProps, ProgressBarProps } from "./progress-bar.type.js";

export const ProgressBar = ({
  value = null,
  animate = true,
  delay,
  fill = progressBarDefaultFill,
  children = <ProgressBar.Indicator />,
  style,
  className,
  ...rest
}: ProgressBarProps) => {
  return (
    <Progress.Root
      {...rest}
      value={value}
      data-margo-animate={animate}
      style={(state) =>
        ({
          ...(typeof style === "function" ? style(state) : style),
          "--margo-progress-bar-fill": fill,
          ...(delay != null && {
            "--margo-progress-bar-delay": typeof delay === "number" ? `${delay}ms` : delay,
          }),
        }) as CSSProperties
      }
      className={joinState("margo-progress-bar", className)}
    >
      {children}
    </Progress.Root>
  );
};

ProgressBar.Track = Progress.Track;

ProgressBar.Indicator = ({ className, ...rest }: ProgressBarIndicatorProps) => {
  return <Progress.Indicator {...rest} className={joinState("margo-progress-bar-indicator", className)} />;
};

ProgressBar.Value = Progress.Value;

ProgressBar.Label = Progress.Label;
