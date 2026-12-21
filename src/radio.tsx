import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import { join } from "./join.helper.js";
import type { RadioGroupProps, RadioProps } from "./radio.type.js";

export const Radio = ({ busy = false, readOnly = false, className, ...rest }: RadioProps) => {
  return (
    <BaseRadio.Root
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      nativeButton
      render={<button />}
      className={join("margo-radio", className)}
    >
      <span className="margo-radio-indicator">
        <BaseRadio.Indicator keepMounted className="margo-radio-mark" />
      </span>
    </BaseRadio.Root>
  );
};

Radio.Group = ({ busy = false, readOnly = false, className, ...rest }: RadioGroupProps) => {
  return (
    <BaseRadioGroup
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={join("margo-radio-group", className)}
    />
  );
};
