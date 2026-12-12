import { Slider as RibSlider } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { SliderProps } from "./type.js";

export const Slider = ({ className, ...rest }: SliderProps) => {
  return <RibSlider {...rest} className={join("margo-slider", className)} />;
};
