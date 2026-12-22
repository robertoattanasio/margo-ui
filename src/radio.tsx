import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import { joinState } from "./join.helper.js";
import type { RadioGroupProps, RadioIndicatorProps, RadioProps } from "./radio.type.js";

export const Radio = ({
  busy = false,
  readOnly = false,
  children = <Radio.Indicator />,
  className,
  ...rest
}: RadioProps) => {
  return (
    <BaseRadio.Root
      nativeButton
      render={<button />}
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-radio", className)}
    >
      {children}
    </BaseRadio.Root>
  );
};

Radio.Indicator = ({ className, ...rest }: RadioIndicatorProps) => {
  return <BaseRadio.Indicator keepMounted {...rest} className={joinState("margo-radio-indicator", className)} />;
};

Radio.Group = ({ busy = false, readOnly = false, className, ...rest }: RadioGroupProps) => {
  return (
    <BaseRadioGroup
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-radio-group", className)}
    />
  );
};
