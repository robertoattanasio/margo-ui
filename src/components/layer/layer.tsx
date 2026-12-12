import { Layer as RibLayer } from "rib-ui";

import { join } from "../../utils/join/join.js";

import type { LayerProps } from "./type.js";

export const Layer = ({ className, ...rest }: LayerProps) => {
  return <RibLayer {...rest} className={join("margo-layer", className)} />;
};
