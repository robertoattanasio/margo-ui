import type { Slider as BaseSlider } from "@base-ui/react/slider";

import type { MargoBusyProps } from "./base.type.js";

export type SliderProps = Omit<BaseSlider.Root.Props<number>, "className" | "render" | "children"> &
  MargoBusyProps & {
    className?: string;
  };
