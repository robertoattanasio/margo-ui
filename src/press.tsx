import { Button as BaseButton } from "@base-ui/react/button";

import { join } from "./join.helper.js";
import { PressClient } from "./press.client.js";
import { pressKindOf } from "./press.helper.js";
import type { PressIconProps, PressLabelProps, PressProps } from "./press.type.js";
import { renderElement } from "./render.helper.js";

export const Press = ({ render, disabled = false, busy = false, type = "button", className, ...rest }: PressProps) => {
  if (render && pressKindOf(render) !== "button")
    return <PressClient {...rest} render={render} disabled={disabled} busy={busy} className={className} />;

  return (
    <BaseButton
      {...rest}
      render={render}
      type={type}
      disabled={disabled || busy}
      focusableWhenDisabled={busy && !disabled}
      aria-busy={busy || undefined}
      className={join("margo-press", className)}
    />
  );
};

Press.Icon = ({ render, className, ...rest }: PressIconProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, className: join("margo-press-icon", className), ...rest },
  });
};

Press.Label = ({ render, className, ...rest }: PressLabelProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: { className: join("margo-press-label", className), ...rest },
  });
};
