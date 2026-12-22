import type { Slider as BaseSlider } from "@base-ui/react/slider";

import type { MargoBusyProps } from "./base.type.js";

export type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  BaseSlider.Root.Props<Value> & MargoBusyProps;

export type SliderControlProps = BaseSlider.Control.Props;

export type SliderTrackProps = BaseSlider.Track.Props;

export type SliderIndicatorProps = BaseSlider.Indicator.Props;

export type SliderThumbProps = BaseSlider.Thumb.Props;
