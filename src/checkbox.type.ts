import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import type { MargoBusyProps } from "./base.type.js";

export type CheckboxProps = BaseCheckbox.Root.Props & MargoBusyProps;

export type CheckboxIndicatorProps = BaseCheckbox.Indicator.Props;
