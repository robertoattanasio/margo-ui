"use client";

import type { MouseEvent } from "react";

import { join } from "./join.helper.js";
import { pressKindOf, pressLinkFor, pressLinkProps } from "./press.helper.js";
import type { PressProps } from "./press.type.js";
import { renderElement, unwrapElement } from "./render.helper.js";

export const PressClient = ({ render, disabled = false, busy = false, className, onClick, ...rest }: PressProps) => {
  const element = render && unwrapElement(render);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled || busy) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
    (element?.props as PressProps | undefined)?.onClick?.(event);
  };

  return renderElement({
    render: element && pressLinkFor({ render: element, disabled, onClick: handleClick }),
    fallback: <a />,
    props: {
      "data-margo-static": pressKindOf(element) === "static" || undefined,
      className: join("margo-press", className),
      ...pressLinkProps({ disabled, busy }),
      ...rest,
      onClick: element ? undefined : handleClick,
    },
  });
};
