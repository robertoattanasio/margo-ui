import type { Ref } from "react";

export type RenderProps = Record<string, unknown> & { ref?: Ref<HTMLElement> };

export type RenderHandler = (event: unknown) => void;
