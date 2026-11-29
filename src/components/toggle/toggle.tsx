import { Toggle as RibToggle } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { ToggleProps } from "./type.js";

export const Toggle = ({ className, ...rest }: ToggleProps) => (
  <RibToggle.Control {...rest} className={join("margo-toggle", className)} />
);
