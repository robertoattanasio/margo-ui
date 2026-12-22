import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import type { CheckboxIndicatorProps, CheckboxProps } from "./checkbox.type.js";
import { joinState } from "./join.helper.js";

export const Checkbox = ({
  busy = false,
  readOnly = false,
  children = <Checkbox.Indicator />,
  className,
  ...rest
}: CheckboxProps) => {
  return (
    <BaseCheckbox.Root
      nativeButton
      render={<button />}
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-checkbox", className)}
    >
      {children}
    </BaseCheckbox.Root>
  );
};

Checkbox.Indicator = ({ className, ...rest }: CheckboxIndicatorProps) => {
  return <BaseCheckbox.Indicator keepMounted {...rest} className={joinState("margo-checkbox-indicator", className)} />;
};
