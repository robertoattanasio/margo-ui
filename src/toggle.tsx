import { Switch as BaseSwitch } from "@base-ui/react/switch";

import { joinState } from "./join.helper.js";
import type { ToggleProps, ToggleThumbProps } from "./toggle.type.js";

export const Toggle = ({
  busy = false,
  readOnly = false,
  children = <Toggle.Thumb />,
  className,
  ...rest
}: ToggleProps) => {
  return (
    <BaseSwitch.Root
      nativeButton
      render={<button />}
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-toggle", className)}
    >
      {children}
    </BaseSwitch.Root>
  );
};

Toggle.Thumb = ({ className, ...rest }: ToggleThumbProps) => {
  return <BaseSwitch.Thumb {...rest} className={joinState("margo-toggle-thumb", className)} />;
};
