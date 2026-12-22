import type { Radio as BaseRadio } from "@base-ui/react/radio";
import type { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import type { MargoBusyProps } from "./base.type.js";

export type RadioProps = BaseRadio.Root.Props & MargoBusyProps;

export type RadioIndicatorProps = BaseRadio.Indicator.Props;

export type RadioGroupProps = BaseRadioGroup.Props & MargoBusyProps;
