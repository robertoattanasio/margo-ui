import type { ProgressProps } from "rib-ui";

export type ProgressBarOwnProps = {
  animate?: boolean;
  delay?: number | string;
  fill?: string;
};

export type ProgressBarProps = ProgressProps & ProgressBarOwnProps;
