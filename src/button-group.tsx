import { Toggle } from "@base-ui/react/toggle";
import { Toolbar } from "@base-ui/react/toolbar";

import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";
import { joinState } from "./join.helper.js";

export const ButtonGroup = ({ className, ...rest }: ButtonGroupProps) => {
  return <Toolbar.Root {...rest} className={joinState("margo-button-group", className)} />;
};

ButtonGroup.Item = ({ disabled = false, busy = false, nativeButton, className, ...rest }: ButtonGroupItemProps) => {
  return (
    <Toolbar.Button
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      nativeButton={nativeButton}
      render={
        <Toggle
          {...rest}
          nativeButton={nativeButton}
          className={joinState("margo-press margo-button-group-item", className)}
        />
      }
    />
  );
};

ButtonGroup.Button = Toolbar.Button;

ButtonGroup.Link = Toolbar.Link;

ButtonGroup.Input = Toolbar.Input;

ButtonGroup.Group = Toolbar.Group;

ButtonGroup.Separator = Toolbar.Separator;
