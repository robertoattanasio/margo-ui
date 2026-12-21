import type { ButtonIndexLabelProps, ButtonIndexMarkerProps, ButtonIndexProps } from "./button-index.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";
import { renderElement } from "./render.helper.js";

export const ButtonIndex = ({ active = false, className, ...rest }: ButtonIndexProps) => {
  return <Press {...rest} data-margo-active={active} className={join("margo-button-index", className)} />;
};

ButtonIndex.Marker = ({ render, className, ...rest }: ButtonIndexMarkerProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, className: join("margo-button-index-marker", className), ...rest },
  });
};

ButtonIndex.Label = ({ render, className, ...rest }: ButtonIndexLabelProps) => {
  return renderElement({
    render,
    fallback: <span />,
    props: { className: join("margo-button-index-label", className), ...rest },
  });
};
