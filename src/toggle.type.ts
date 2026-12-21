import type { Switch as BaseSwitch } from "@base-ui/react/switch";

import type { MargoBusyProps } from "./base.type.js";

export type ToggleProps = Omit<BaseSwitch.Root.Props, "className" | "render" | "nativeButton"> &
  MargoBusyProps & {
    className?: string;
  };
