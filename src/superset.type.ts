import type { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { Input as BaseInput } from "@base-ui/react/input";
import type { Menu as BaseMenu } from "@base-ui/react/menu";
import type { Popover as BasePopover } from "@base-ui/react/popover";
import type { Progress as BaseProgress } from "@base-ui/react/progress";
import type { Radio as BaseRadio } from "@base-ui/react/radio";
import type { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { Select as BaseSelect } from "@base-ui/react/select";
import type { Slider as BaseSlider } from "@base-ui/react/slider";
import type { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import type {
  AccordionHeaderProps,
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.type.js";
import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";
import type { CheckboxIndicatorProps, CheckboxProps } from "./checkbox.type.js";
import type { CollapsiblePanelProps, CollapsibleProps, CollapsibleTriggerProps } from "./collapsible.type.js";
import type { DialogProps } from "./dialog.type.js";
import type { InputControlProps } from "./input.type.js";
import type {
  LayerBackdropProps,
  LayerCloseProps,
  LayerPopupProps,
  LayerProps,
  LayerTitleProps,
  LayerTriggerProps,
  LayerViewportProps,
} from "./layer.type.js";
import type {
  MenuCheckboxItemProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuPopupProps,
  MenuPositionerProps,
  MenuProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuSubmenuTriggerProps,
  MenuTriggerProps,
} from "./menu.type.js";
import type {
  PopoverCloseProps,
  PopoverPopupProps,
  PopoverPositionerProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "./popover.type.js";
import type { ProgressBarIndicatorProps, ProgressBarProps } from "./progress-bar.type.js";
import type { RadioGroupProps, RadioIndicatorProps, RadioProps } from "./radio.type.js";
import type {
  SelectIconProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectListProps,
  SelectPopupProps,
  SelectPositionerProps,
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./select.type.js";
import type { SheetProps } from "./sheet.type.js";
import type {
  SliderControlProps,
  SliderIndicatorProps,
  SliderProps,
  SliderThumbProps,
  SliderTrackProps,
} from "./slider.type.js";
import type { ToggleProps, ToggleThumbProps } from "./toggle.type.js";
import type { TooltipPopupProps, TooltipPositionerProps, TooltipProps, TooltipTriggerProps } from "./tooltip.type.js";

type Covers<Margo, Base> = [Exclude<keyof Base, keyof Margo>] extends [never] ? true : false;

type Expect<Check extends true> = Check;

export type Superset = [
  Expect<Covers<AccordionProps, BaseAccordion.Root.Props>>,
  Expect<Covers<AccordionItemProps, BaseAccordion.Item.Props>>,
  Expect<Covers<AccordionHeaderProps, BaseAccordion.Header.Props>>,
  Expect<Covers<AccordionTriggerProps, BaseAccordion.Trigger.Props>>,
  Expect<Covers<AccordionPanelProps, BaseAccordion.Panel.Props>>,
  Expect<Covers<ButtonGroupProps, BaseToolbar.Root.Props>>,
  Expect<Covers<ButtonGroupItemProps, BaseToggle.Props>>,
  Expect<Covers<CheckboxProps, BaseCheckbox.Root.Props>>,
  Expect<Covers<CheckboxIndicatorProps, BaseCheckbox.Indicator.Props>>,
  Expect<Covers<CollapsibleProps, BaseCollapsible.Root.Props>>,
  Expect<Covers<CollapsibleTriggerProps, BaseCollapsible.Trigger.Props>>,
  Expect<Covers<CollapsiblePanelProps, BaseCollapsible.Panel.Props>>,
  Expect<Covers<DialogProps, BaseDialog.Popup.Props>>,
  Expect<Covers<SheetProps, BaseDialog.Popup.Props>>,
  Expect<Covers<InputControlProps, BaseInput.Props>>,
  Expect<Covers<LayerProps, BaseDialog.Root.Props>>,
  Expect<Covers<LayerTriggerProps, BaseDialog.Trigger.Props>>,
  Expect<Covers<LayerBackdropProps, BaseDialog.Backdrop.Props>>,
  Expect<Covers<LayerViewportProps, BaseDialog.Viewport.Props>>,
  Expect<Covers<LayerPopupProps, BaseDialog.Popup.Props>>,
  Expect<Covers<LayerTitleProps, BaseDialog.Title.Props>>,
  Expect<Covers<LayerCloseProps, BaseDialog.Close.Props>>,
  Expect<Covers<MenuProps, BaseMenu.Root.Props>>,
  Expect<Covers<MenuTriggerProps, BaseMenu.Trigger.Props>>,
  Expect<Covers<MenuPositionerProps, BaseMenu.Positioner.Props>>,
  Expect<Covers<MenuPopupProps, BaseMenu.Popup.Props>>,
  Expect<Covers<MenuItemProps, BaseMenu.Item.Props>>,
  Expect<Covers<MenuLinkItemProps, BaseMenu.LinkItem.Props>>,
  Expect<Covers<MenuCheckboxItemProps, BaseMenu.CheckboxItem.Props>>,
  Expect<Covers<MenuRadioItemProps, BaseMenu.RadioItem.Props>>,
  Expect<Covers<MenuSubmenuTriggerProps, BaseMenu.SubmenuTrigger.Props>>,
  Expect<Covers<MenuSeparatorProps, BaseMenu.Separator.Props>>,
  Expect<Covers<PopoverProps, BasePopover.Root.Props>>,
  Expect<Covers<PopoverTriggerProps, BasePopover.Trigger.Props>>,
  Expect<Covers<PopoverPositionerProps, BasePopover.Positioner.Props>>,
  Expect<Covers<PopoverPopupProps, BasePopover.Popup.Props>>,
  Expect<Covers<PopoverTitleProps, BasePopover.Title.Props>>,
  Expect<Covers<PopoverCloseProps, BasePopover.Close.Props>>,
  Expect<Covers<ProgressBarProps, BaseProgress.Root.Props>>,
  Expect<Covers<ProgressBarIndicatorProps, BaseProgress.Indicator.Props>>,
  Expect<Covers<RadioProps, BaseRadio.Root.Props>>,
  Expect<Covers<RadioIndicatorProps, BaseRadio.Indicator.Props>>,
  Expect<Covers<RadioGroupProps, BaseRadioGroup.Props>>,
  Expect<Covers<SelectProps, BaseSelect.Root.Props<string>>>,
  Expect<Covers<SelectTriggerProps, BaseSelect.Trigger.Props>>,
  Expect<Covers<SelectValueProps, BaseSelect.Value.Props>>,
  Expect<Covers<SelectIconProps, BaseSelect.Icon.Props>>,
  Expect<Covers<SelectPositionerProps, BaseSelect.Positioner.Props>>,
  Expect<Covers<SelectPopupProps, BaseSelect.Popup.Props>>,
  Expect<Covers<SelectListProps, BaseSelect.List.Props>>,
  Expect<Covers<SelectItemProps, BaseSelect.Item.Props>>,
  Expect<Covers<SelectItemTextProps, BaseSelect.ItemText.Props>>,
  Expect<Covers<SliderProps, BaseSlider.Root.Props>>,
  Expect<Covers<SliderControlProps, BaseSlider.Control.Props>>,
  Expect<Covers<SliderTrackProps, BaseSlider.Track.Props>>,
  Expect<Covers<SliderIndicatorProps, BaseSlider.Indicator.Props>>,
  Expect<Covers<SliderThumbProps, BaseSlider.Thumb.Props>>,
  Expect<Covers<ToggleProps, BaseSwitch.Root.Props>>,
  Expect<Covers<ToggleThumbProps, BaseSwitch.Thumb.Props>>,
  Expect<Covers<TooltipProps, BaseTooltip.Root.Props>>,
  Expect<Covers<TooltipTriggerProps, BaseTooltip.Trigger.Props>>,
  Expect<Covers<TooltipPositionerProps, BaseTooltip.Positioner.Props>>,
  Expect<Covers<TooltipPopupProps, BaseTooltip.Popup.Props>>,
];
