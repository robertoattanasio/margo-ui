import type { Progress as BaseProgress } from "@base-ui/react/progress";
import type { CSSProperties } from "react";

export type ProgressBarOwnProps = {
  value?: number;
  animate?: boolean;
  delay?: number | string;
  fill?: string;
};

export type ProgressBarProps = Omit<BaseProgress.Root.Props, "value" | "className" | "style" | "render" | "children"> &
  ProgressBarOwnProps & {
    className?: string;
    style?: CSSProperties;
  };
