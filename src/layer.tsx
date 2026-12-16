import { Layer as RibLayer } from "rib-ui";

import { join } from "./join.helper.js";

import type { LayerProps } from "./layer.type.js";

export const Layer = ({ className, ...rest }: LayerProps) => {
  return <RibLayer {...rest} className={join("margo-layer", className)} />;
};
