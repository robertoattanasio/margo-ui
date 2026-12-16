import { Button as RibButton } from "rib-ui";

import { join } from "./join.helper.js";

import type { ButtonMicroProps } from "./button-micro.type.js";

export const ButtonMicro = ({ active = false, className, ...rest }: ButtonMicroProps) => {
  return <RibButton {...rest} data-margo-active={active} className={join("margo-button-micro", className)} />;
};
