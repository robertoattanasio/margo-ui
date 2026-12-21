import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import type { CheckboxProps } from "./checkbox.type.js";
import { join } from "./join.helper.js";

export const Checkbox = ({ busy = false, readOnly = false, className, ...rest }: CheckboxProps) => {
  return (
    <BaseCheckbox.Root
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      nativeButton
      render={<button />}
      className={join("margo-checkbox", className)}
    >
      <span className="margo-checkbox-indicator">
        <BaseCheckbox.Indicator keepMounted className="margo-checkbox-mark" />
      </span>
    </BaseCheckbox.Root>
  );
};
