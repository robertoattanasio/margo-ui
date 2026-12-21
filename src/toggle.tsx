import { Switch as BaseSwitch } from "@base-ui/react/switch";

import { join } from "./join.helper.js";
import type { ToggleProps } from "./toggle.type.js";

export const Toggle = ({ busy = false, readOnly = false, className, ...rest }: ToggleProps) => {
  return (
    <BaseSwitch.Root
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      nativeButton
      render={<button />}
      className={join("margo-toggle", className)}
    >
      <span className="margo-toggle-track">
        <BaseSwitch.Thumb className="margo-toggle-thumb" />
      </span>
    </BaseSwitch.Root>
  );
};
