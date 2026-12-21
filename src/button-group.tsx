import { Toggle } from "@base-ui/react/toggle";
import { Toolbar } from "@base-ui/react/toolbar";

import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";
import { join } from "./join.helper.js";

export const ButtonGroup = ({ className, ...rest }: ButtonGroupProps) => {
  return <Toolbar.Root {...rest} className={join("margo-button-group", className)} />;
};

ButtonGroup.Item = ({
  pressed,
  defaultPressed,
  onPressedChange,
  disabled = false,
  busy = false,
  render,
  className,
  ...rest
}: ButtonGroupItemProps) => {
  return (
    <Toolbar.Button
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      render={
        <Toggle pressed={pressed} defaultPressed={defaultPressed} onPressedChange={onPressedChange} render={render} />
      }
      className={join("margo-press margo-button-group-item", className)}
    />
  );
};
