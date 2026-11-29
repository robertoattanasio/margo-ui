import { Button as RibButton } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { ButtonMicroProps } from "./type.js";

export const ButtonMicro = ({ active = false, className, ...rest }: ButtonMicroProps) => (
  <RibButton {...rest} data-margo-active={active} className={join("margo-button-micro", className)} />
);
