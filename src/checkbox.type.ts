import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import type { MargoBusyProps } from "./base.type.js";

export type CheckboxProps = Omit<BaseCheckbox.Root.Props, "className" | "render" | "nativeButton"> &
  MargoBusyProps & {
    className?: string;
  };
