"use client";

import { cloneElement } from "react";
import type { PointerEvent, ReactElement } from "react";
import { r } from "react-renderable";

import { join } from "./join.helper.js";
import { unwrapElement } from "./render.helper.js";
import { useRipple } from "./ripple.hook.js";
import type { RippleChildProps, RippleProps } from "./ripple.type.js";

export const Ripple = ({ children, disabled = false, rippleClassName }: RippleProps) => {
  const { endRipple, ripple, startRipple } = useRipple();
  const child = unwrapElement(children) as ReactElement<RippleChildProps>;

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (!disabled) startRipple(event);
    child.props.onPointerUp?.(event);
  };

  return cloneElement(child, {
    className: join("margo-ripple-host", child.props.className),
    onPointerUp: handlePointerUp,
    children: (
      <>
        {child.props.children}
        <r.show when={ripple}>
          <span
            key={ripple?.id}
            aria-hidden
            className={join("margo-ripple margo-animation-ripple", rippleClassName)}
            style={{
              height: ripple?.size,
              left: ripple?.x,
              top: ripple?.y,
              width: ripple?.size,
            }}
            onAnimationEnd={endRipple}
          />
        </r.show>
      </>
    ),
  });
};
