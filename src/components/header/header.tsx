import { renderElement } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { HeaderLeadingProps, HeaderProps, HeaderTitleProps, HeaderTrailingProps } from "./type.js";

export const Header = ({ render, className, ...rest }: HeaderProps) =>
  renderElement({ render, fallback: <header />, props: { className: join("margo-header", className), ...rest } });

Header.Leading = ({ render, className, ...rest }: HeaderLeadingProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-margo-header-slot": true, className: join("margo-header-leading", className), ...rest },
  });

Header.Title = ({ render, className, ...rest }: HeaderTitleProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-margo-header-slot": true, className: join("margo-header-title", className), ...rest },
  });

Header.Trailing = ({ render, className, ...rest }: HeaderTrailingProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-margo-header-slot": true, className: join("margo-header-trailing", className), ...rest },
  });
