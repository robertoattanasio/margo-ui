import type { Radio as BaseRadio } from "@base-ui/react/radio";
import type { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import type { MargoBusyProps } from "./base.type.js";

export type RadioProps = Omit<BaseRadio.Root.Props, "className" | "render" | "nativeButton" | "value"> &
  MargoBusyProps & {
    value: string;
    className?: string;
  };

export type RadioGroupProps = Omit<BaseRadioGroup.Props<string>, "className" | "render"> &
  MargoBusyProps & {
    className?: string;
  };
