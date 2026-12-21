"use client";

import { cloneElement } from "react";
import type { PointerEvent, ReactElement } from "react";

import { borderGlowPlacementClassName } from "./border-glow.constant.js";
import type { BorderGlowChildProps, BorderGlowProps } from "./border-glow.type.js";
import { join } from "./join.helper.js";
import { unwrapElement } from "./render.helper.js";

export const BorderGlow = ({ children, placement = "all", tolerance = 1 }: BorderGlowProps) => {
  const child = unwrapElement(children) as ReactElement<BorderGlowChildProps>;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return child.props.onPointerMove?.(event);

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const size = Math.max(bounds.width, bounds.height) * Math.min(Math.max(tolerance, 0), 1);

    event.currentTarget.style.setProperty("--margo-border-glow-size", `${size}px`);
    event.currentTarget.style.setProperty("--margo-border-glow-x", `${placement === "right" ? bounds.width - x : x}px`);
    event.currentTarget.style.setProperty(
      "--margo-border-glow-y",
      `${placement === "bottom" ? bounds.height - y : y}px`,
    );

    child.props.onPointerMove?.(event);
  };

  return cloneElement(child, {
    className: join("margo-border-glow", borderGlowPlacementClassName[placement], child.props.className),
    onPointerMove: handlePointerMove,
  });
};
