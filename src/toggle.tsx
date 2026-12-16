import { Toggle as RibToggle } from "rib-ui";

import { join } from "./join.helper.js";

import type { ToggleProps } from "./toggle.type.js";

export const Toggle = ({ className, style, ...rest }: ToggleProps) => {
  return (
    <RibToggle className={join("margo-toggle", className)} style={style}>
      <RibToggle.Control {...rest} />
      <RibToggle.Track className="margo-toggle-track">
        <RibToggle.Thumb className="margo-toggle-thumb" />
      </RibToggle.Track>
    </RibToggle>
  );
};
