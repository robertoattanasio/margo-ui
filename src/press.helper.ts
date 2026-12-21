import { cloneElement } from "react";
import type { MouseEventHandler, ReactElement } from "react";

import { unwrapElement } from "./render.helper.js";

export const pressKindOf = (render?: ReactElement) => {
  if (!render) return "button";

  const element = unwrapElement(render);

  if (element.type === "button") return "button";
  if (element.type === "a" || typeof element.type !== "string") return "link";

  return "static";
};

export const pressLinkFor = ({
  render,
  disabled,
  onClick,
}: {
  render: ReactElement;
  disabled: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) => {
  if (disabled && render.type === "a") return cloneElement(render, { href: undefined, onClick } as object);

  return cloneElement(render, { onClick } as object);
};

export const pressLinkProps = ({ disabled, busy }: { disabled: boolean; busy: boolean }) => {
  if (disabled) return { "aria-disabled": true, tabIndex: -1 };
  if (busy) return { "aria-disabled": true, "aria-busy": true };

  return {};
};
