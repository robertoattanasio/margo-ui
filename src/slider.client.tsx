"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";

import { joinState } from "./join.helper.js";
import type { SliderProps } from "./slider.type.js";

export const SliderClient = <Value extends number | readonly number[]>({
  busy = false,
  onValueChange,
  className,
  ...rest
}: SliderProps<Value>) => {
  const handleValueChange: SliderProps<Value>["onValueChange"] = (value, details) => {
    if (busy) return details.cancel();

    onValueChange?.(value, details);
  };

  return (
    <BaseSlider.Root
      {...rest}
      onValueChange={handleValueChange}
      aria-busy={busy || undefined}
      className={joinState("margo-slider", className)}
    />
  );
};
