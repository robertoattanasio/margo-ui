import { Slider as RibSlider } from "rib-ui";

import { join } from "./join.helper.js";

import type { SliderProps } from "./slider.type.js";

export const Slider = ({ className, ...rest }: SliderProps) => {
  return <RibSlider {...rest} className={join("margo-slider", className)} />;
};
