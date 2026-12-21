"use client";

import type { MouseEvent } from "react";

import type { InputProps } from "./input.type.js";
import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";

export const InputClient = ({ render, active = false, className, onClick, ...rest }: InputProps) => {
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    onClick?.(event);

    if (!(event.target instanceof Element)) return;
    if (event.target.closest(".margo-input-control, button, a, label")) return;

    const control = event.currentTarget.querySelector(".margo-input-control");

    if (control instanceof HTMLElement && !control.matches(":disabled")) control.focus();
  };

  return renderElement({
    render,
    fallback: <div />,
    props: { "data-margo-active": active, className: join("margo-input", className), ...rest, onClick: handleClick },
  });
};
