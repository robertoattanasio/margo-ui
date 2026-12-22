import { Slider as BaseSlider } from "@base-ui/react/slider";

import { joinState } from "./join.helper.js";
import { SliderClient } from "./slider.client.js";
import type {
  SliderControlProps,
  SliderIndicatorProps,
  SliderProps,
  SliderThumbProps,
  SliderTrackProps,
} from "./slider.type.js";

export const Slider = <Value extends number | readonly number[]>({
  "aria-label": label,
  children,
  ...rest
}: SliderProps<Value>) => {
  if (children) {
    return (
      <SliderClient {...rest} aria-label={label}>
        {children}
      </SliderClient>
    );
  }

  return (
    <SliderClient {...rest}>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb aria-label={label} />
        </Slider.Track>
      </Slider.Control>
    </SliderClient>
  );
};

Slider.Label = BaseSlider.Label;

Slider.Value = BaseSlider.Value;

Slider.Control = ({ className, ...rest }: SliderControlProps) => {
  return <BaseSlider.Control {...rest} className={joinState("margo-slider-control", className)} />;
};

Slider.Track = ({ className, ...rest }: SliderTrackProps) => {
  return <BaseSlider.Track {...rest} className={joinState("margo-slider-track", className)} />;
};

Slider.Indicator = ({ className, ...rest }: SliderIndicatorProps) => {
  return <BaseSlider.Indicator {...rest} className={joinState("margo-slider-indicator", className)} />;
};

Slider.Thumb = ({ className, ...rest }: SliderThumbProps) => {
  return <BaseSlider.Thumb {...rest} className={joinState("margo-slider-thumb", className)} />;
};
