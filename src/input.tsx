import { Input as BaseInput } from "@base-ui/react/input";

import { InputClient } from "./input.client.js";
import type { InputControlProps, InputIconProps, InputProps } from "./input.type.js";
import { join, joinState } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const Input = (props: InputProps) => {
  return <InputClient {...props} />;
};

Input.Icon = ({ render, className, ...rest }: InputIconProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: { className: join("margo-input-icon", className), ...rest },
  });
};

Input.Control = ({ busy = false, readOnly = false, className, ...rest }: InputControlProps) => {
  return (
    <BaseInput
      {...rest}
      readOnly={readOnly || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-input-control", className)}
    />
  );
};
