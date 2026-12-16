import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type BlockquoteProps = ComponentProps<"blockquote"> & Pick<RibProps, "render">;
