import type { Progress as BaseProgress } from "@base-ui/react/progress";

export type ProgressBarOwnProps = {
  value?: number | null;
  animate?: boolean;
  delay?: number | string;
  fill?: string;
};

export type ProgressBarProps = Omit<BaseProgress.Root.Props, "value"> & ProgressBarOwnProps;

export type ProgressBarIndicatorProps = BaseProgress.Indicator.Props;
