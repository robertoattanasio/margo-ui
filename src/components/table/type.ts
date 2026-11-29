import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type TableProps = ComponentProps<"table"> & Pick<RibProps, "render">;

export type TableHeadProps = ComponentProps<"thead"> & Pick<RibProps, "render">;

export type TableBodyProps = ComponentProps<"tbody"> & Pick<RibProps, "render">;

export type TableRowProps = ComponentProps<"tr"> & Pick<RibProps, "render">;

export type TableHeadCellProps = ComponentProps<"th"> & Pick<RibProps, "render">;

export type TableCellProps = ComponentProps<"td"> & Pick<RibProps, "render">;
