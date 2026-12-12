import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type {
  TableProps,
  TableHeadProps,
  TableBodyProps,
  TableRowProps,
  TableHeadCellProps,
  TableCellProps,
} from "./type.js";

export const Table = ({ render, className, ...rest }: TableProps) => {
  return (
    <div className="margo-table-wrapper">
      {renderElement({ render, fallback: <table />, props: { className: join("margo-table", className), ...rest } })}
    </div>
  );
};

Table.Head = ({ render, className, ...rest }: TableHeadProps) =>
  renderElement({ render, fallback: <thead />, props: { className: join("margo-table-head", className), ...rest } });

Table.Body = ({ render, className, ...rest }: TableBodyProps) =>
  renderElement({ render, fallback: <tbody />, props: { className: join("margo-table-body", className), ...rest } });

Table.Row = ({ render, className, ...rest }: TableRowProps) =>
  renderElement({ render, fallback: <tr />, props: { className: join("margo-table-row", className), ...rest } });

Table.HeadCell = ({ render, className, ...rest }: TableHeadCellProps) =>
  renderElement({ render, fallback: <th />, props: { className: join("margo-table-head-cell", className), ...rest } });

Table.Cell = ({ render, className, ...rest }: TableCellProps) =>
  renderElement({ render, fallback: <td />, props: { className: join("margo-table-cell", className), ...rest } });
