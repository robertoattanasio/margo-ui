"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";

import { join } from "./join.helper.js";
import type { SliderProps } from "./slider.type.js";

export const Slider = ({ "aria-label": label, busy = false, onValueChange, className, ...rest }: SliderProps) => {
  const handleValueChange = (value: number, details: BaseSlider.Root.ChangeEventDetails) => {
    if (busy) return details.cancel();

    onValueChange?.(value, details);
  };

  return (
    <BaseSlider.Root
      {...rest}
      onValueChange={handleValueChange}
      aria-busy={busy || undefined}
      className={join("margo-slider", className)}
    >
      <BaseSlider.Control className="margo-slider-control">
        <BaseSlider.Track className="margo-slider-track">
          <BaseSlider.Indicator className="margo-slider-indicator" />
          <BaseSlider.Thumb aria-label={label} className="margo-slider-thumb" />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
};
