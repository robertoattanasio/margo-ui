import type { Toggle } from "@base-ui/react/toggle";
import type { Toolbar } from "@base-ui/react/toolbar";

import type { MargoBusyProps } from "./base.type.js";

export type ButtonGroupProps = Toolbar.Root.Props;

export type ButtonGroupItemProps = Toggle.Props & MargoBusyProps;
