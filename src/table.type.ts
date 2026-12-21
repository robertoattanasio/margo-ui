import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type TableProps = ComponentProps<"table"> & MargoProps;

export type TableHeadProps = ComponentProps<"thead"> & MargoProps;

export type TableBodyProps = ComponentProps<"tbody"> & MargoProps;

export type TableRowProps = ComponentProps<"tr"> & MargoProps;

export type TableHeadCellProps = ComponentProps<"th"> & MargoProps;

export type TableCellProps = ComponentProps<"td"> & MargoProps;
