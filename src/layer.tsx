import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import { Button } from "./button.js";
import { join } from "./join.helper.js";
import type {
  LayerCloseProps,
  LayerContentProps,
  LayerPopupProps,
  LayerProps,
  LayerTriggerProps,
} from "./layer.type.js";

export const Layer = (props: LayerProps) => {
  return <BaseDialog.Root {...props} />;
};

Layer.Trigger = ({ handle, payload, ...rest }: LayerTriggerProps) => {
  return <BaseDialog.Trigger handle={handle} payload={payload} render={<Button {...rest} />} />;
};

Layer.createHandle = BaseDialog.createHandle;

Layer.Content = ({ className, ...rest }: LayerContentProps) => {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="margo-layer-backdrop" />
      <BaseDialog.Viewport {...rest} className={join("margo-layer", className)} />
    </BaseDialog.Portal>
  );
};

Layer.Popup = ({ className, ...rest }: LayerPopupProps) => {
  return <BaseDialog.Popup {...rest} className={join("margo-layer-popup", className)} />;
};

Layer.Close = (props: LayerCloseProps) => {
  return <BaseDialog.Close render={<Button {...props} />} />;
};
