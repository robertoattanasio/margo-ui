import { Children, cloneElement, isValidElement } from "react";
import type { CSSProperties, ReactElement, Ref } from "react";

import { join } from "./join.helper.js";
import type { RenderHandler, RenderProps } from "./render.type.js";

export const renderElement = ({
  render,
  fallback,
  props,
}: {
  render?: ReactElement;
  fallback: ReactElement;
  props: RenderProps;
}) => {
  const element = unwrapElement(render ?? fallback) as ReactElement<RenderProps>;
  const elementProps = element.props;

  return cloneElement(element, { ...mergeProps(props, elementProps), ref: mergeRef([props.ref, elementProps.ref]) });
};

export const unwrapElement = (element: ReactElement) => {
  if ((element as { $$typeof?: symbol }).$$typeof !== Symbol.for("react.lazy")) return element;

  const found: ReactElement[] = [];

  Children.forEach(element, (child) => {
    if (isValidElement(child)) found.push(child);
  });

  return found[0] ?? element;
};

export const mergeProps = (own: RenderProps, element: RenderProps) => {
  const merged: RenderProps = { ...own, ...element };

  Object.keys(element).forEach((key) => {
    if (isHandlerPair(key, own[key], element[key]))
      merged[key] = chainHandler(own[key] as RenderHandler, element[key] as RenderHandler);
  });

  merged.className = join(own.className as string, element.className as string) || undefined;
  merged.style = mergeStyle(own.style as CSSProperties, element.style as CSSProperties);

  delete merged.ref;

  return merged;
};

export const mergeRef = (refList: (Ref<HTMLElement> | undefined)[]) => {
  const usedList = refList.filter(Boolean);

  if (usedList.length === 0) return undefined;
  if (usedList.length === 1) return usedList[0];

  return (node: HTMLElement | null) => {
    usedList.forEach((ref) => assignRef(ref, node));
  };
};

const assignRef = (ref: Ref<HTMLElement> | undefined, node: HTMLElement | null) => {
  if (typeof ref === "function") return void ref(node);
  if (ref) ref.current = node;
};

const isHandlerPair = (key: string, own: unknown, element: unknown) => {
  return /^on[A-Z]/.test(key) && typeof own === "function" && typeof element === "function";
};

const chainHandler = (own: RenderHandler, element: RenderHandler) => {
  return (event: unknown) => {
    own(event);
    element(event);
  };
};

const mergeStyle = (own?: CSSProperties, element?: CSSProperties) => {
  if (!own && !element) return undefined;

  return { ...own, ...element };
};
