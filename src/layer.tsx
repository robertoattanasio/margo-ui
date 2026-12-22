import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import { Button } from "./button.js";
import { joinState } from "./join.helper.js";
import type {
  LayerBackdropProps,
  LayerCloseProps,
  LayerPopupProps,
  LayerProps,
  LayerTitleProps,
  LayerTriggerProps,
  LayerViewportProps,
} from "./layer.type.js";

export const Layer = (props: LayerProps) => {
  return <BaseDialog.Root {...props} />;
};

Layer.Trigger = (props: LayerTriggerProps) => {
  return <BaseDialog.Trigger render={<Button />} {...props} />;
};

Layer.Portal = BaseDialog.Portal;

Layer.Backdrop = ({ className, ...rest }: LayerBackdropProps) => {
  return <BaseDialog.Backdrop {...rest} className={joinState("margo-layer-backdrop", className)} />;
};

Layer.Viewport = ({ className, ...rest }: LayerViewportProps) => {
  return <BaseDialog.Viewport {...rest} className={joinState("margo-layer", className)} />;
};

Layer.Popup = ({ className, ...rest }: LayerPopupProps) => {
  return <BaseDialog.Popup {...rest} className={joinState("margo-layer-popup", className)} />;
};

Layer.Title = (props: LayerTitleProps) => {
  return <BaseDialog.Title render={<div />} {...props} />;
};

Layer.Description = BaseDialog.Description;

Layer.Close = (props: LayerCloseProps) => {
  return <BaseDialog.Close render={<Button />} {...props} />;
};

Layer.createHandle = BaseDialog.createHandle;
