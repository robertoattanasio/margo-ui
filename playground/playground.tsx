import { BlockquoteDemo } from "./components/blockquote-demo.js";
import { BorderGlowDemo } from "./components/border-glow-demo.js";
import { ButtonDemo } from "./components/button-demo.js";
import { ButtonGroupDemo } from "./components/button-group-demo.js";
import { ButtonIndexDemo } from "./components/button-index-demo.js";
import { ButtonMicroDemo } from "./components/button-micro-demo.js";
import { CalloutDemo } from "./components/callout-demo.js";
import { CardDemo } from "./components/card-demo.js";
import { CheckboxDemo } from "./components/checkbox-demo.js";
import { ChipDemo } from "./components/chip-demo.js";
import { CodeDemo } from "./components/code-demo.js";
import { DialogDemo } from "./components/dialog-demo.js";
import { HeaderDemo } from "./components/header-demo.js";
import { InputDemo } from "./components/input-demo.js";
import { ItemDemo } from "./components/item-demo.js";
import { LabelDemo } from "./components/label-demo.js";
import { LayerDemo } from "./components/layer-demo.js";
import { PopoverDemo } from "./components/popover-demo.js";
import { ProgressBarDemo } from "./components/progress-bar-demo.js";
import { RippleDemo } from "./components/ripple-demo.js";
import { SelectDemo } from "./components/select-demo.js";
import { SheetDemo } from "./components/sheet-demo.js";
import { SliderDemo } from "./components/slider-demo.js";
import { SpinnerDemo } from "./components/spinner-demo.js";
import { TableDemo } from "./components/table-demo.js";
import { TextAreaDemo } from "./components/text-area-demo.js";
import { ToggleDemo } from "./components/toggle-demo.js";
import { TooltipDemo } from "./components/tooltip-demo.js";
import { Top } from "./components/top.js";

export const Playground = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        paddingInline: "2rem",
        backgroundColor: "var(--margo-color-main)",
        color: "var(--margo-color-on-main)",
      }}
    >
      <Top />
      <BlockquoteDemo />
      <BorderGlowDemo />
      <ButtonDemo />
      <ButtonGroupDemo />
      <ButtonIndexDemo />
      <ButtonMicroDemo />
      <CalloutDemo />
      <CardDemo />
      <CheckboxDemo />
      <ChipDemo />
      <CodeDemo />
      <DialogDemo />
      <HeaderDemo />
      <InputDemo />
      <ItemDemo />
      <LabelDemo />
      <LayerDemo />
      <PopoverDemo />
      <ProgressBarDemo />
      <RippleDemo />
      <SelectDemo />
      <SheetDemo />
      <SliderDemo />
      <SpinnerDemo />
      <TableDemo />
      <TextAreaDemo />
      <ToggleDemo />
      <TooltipDemo />
    </main>
  );
};
