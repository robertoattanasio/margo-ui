import type { Switch as BaseSwitch } from "@base-ui/react/switch";

import type { MargoBusyProps } from "./base.type.js";

export type ToggleProps = BaseSwitch.Root.Props & MargoBusyProps;

export type ToggleThumbProps = BaseSwitch.Thumb.Props;
