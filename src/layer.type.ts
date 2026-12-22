import type { Dialog as BaseDialog } from "@base-ui/react/dialog";

import type { MargoBusyProps } from "./base.type.js";
import type { ButtonOwnProps } from "./button.type.js";

export type LayerProps = BaseDialog.Root.Props;

export type LayerHandle = BaseDialog.Handle<unknown>;

export type LayerTriggerProps = BaseDialog.Trigger.Props & ButtonOwnProps & MargoBusyProps;

export type LayerBackdropProps = BaseDialog.Backdrop.Props;

export type LayerViewportProps = BaseDialog.Viewport.Props;

export type LayerPopupProps = BaseDialog.Popup.Props;

export type LayerTitleProps = BaseDialog.Title.Props;

export type LayerCloseProps = BaseDialog.Close.Props & ButtonOwnProps & MargoBusyProps;
