import { useLayoutEffect } from "react";
import { r } from "react-renderable";

import { AccordionDemo } from "../components/accordion-demo.js";
import { BlockquoteDemo } from "../components/blockquote-demo.js";
import { BorderGlowDemo } from "../components/border-glow-demo.js";
import { ButtonDemo } from "../components/button-demo.js";
import { ButtonGroupDemo } from "../components/button-group-demo.js";
import { ButtonIndexDemo } from "../components/button-index-demo.js";
import { ButtonMenuDemo } from "../components/button-menu-demo.js";
import { ButtonMicroDemo } from "../components/button-micro-demo.js";
import { ButtonSquareDemo } from "../components/button-square-demo.js";
import { CalloutDemo } from "../components/callout-demo.js";
import { CardDemo } from "../components/card-demo.js";
import { CheckboxDemo } from "../components/checkbox-demo.js";
import { ChipDemo } from "../components/chip-demo.js";
import { CodeDemo } from "../components/code-demo.js";
import { CollapsibleDemo } from "../components/collapsible-demo.js";
import { DialogDemo } from "../components/dialog-demo.js";
import { HeaderDemo } from "../components/header-demo.js";
import { InputDemo } from "../components/input-demo.js";
import { ItemDemo } from "../components/item-demo.js";
import { LabelDemo } from "../components/label-demo.js";
import { LayerDemo } from "../components/layer-demo.js";
import { MenuDemo } from "../components/menu-demo.js";
import { PopoverDemo } from "../components/popover-demo.js";
import { ProgressBarDemo } from "../components/progress-bar-demo.js";
import { RadioDemo } from "../components/radio-demo.js";
import { RippleDemo } from "../components/ripple-demo.js";
import { SelectDemo } from "../components/select-demo.js";
import { SheetDemo } from "../components/sheet-demo.js";
import { SliderDemo } from "../components/slider-demo.js";
import { SpinnerDemo } from "../components/spinner-demo.js";
import { TableDemo } from "../components/table-demo.js";
import { Tabs } from "../components/tabs.js";
import { TextAreaDemo } from "../components/text-area-demo.js";
import { ToggleDemo } from "../components/toggle-demo.js";
import { TooltipDemo } from "../components/tooltip-demo.js";
import { Top } from "../components/top.js";
import { usePlaygroundTab } from "./playground.hook.js";

export const Playground = () => {
  return (
    <>
      <Top />
      <main data-og="grid" style={{ rowGap: "3rem", paddingBlock: "4rem 8rem" }}>
        <Tabs />
        <article data-og-col="1/13 768:4/13">
          <Panel />
        </article>
      </main>
    </>
  );
};

const Panel = () => {
  const tab = usePlaygroundTab();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);

  return (
    <r.switch value={tab}>
      <r.switch.case is="accordion">
        <AccordionDemo />
      </r.switch.case>
      <r.switch.case is="blockquote">
        <BlockquoteDemo />
      </r.switch.case>
      <r.switch.case is="border-glow">
        <BorderGlowDemo />
      </r.switch.case>
      <r.switch.case is="button">
        <ButtonDemo />
      </r.switch.case>
      <r.switch.case is="button-group">
        <ButtonGroupDemo />
      </r.switch.case>
      <r.switch.case is="button-index">
        <ButtonIndexDemo />
      </r.switch.case>
      <r.switch.case is="button-menu">
        <ButtonMenuDemo />
      </r.switch.case>
      <r.switch.case is="button-micro">
        <ButtonMicroDemo />
      </r.switch.case>
      <r.switch.case is="button-square">
        <ButtonSquareDemo />
      </r.switch.case>
      <r.switch.case is="callout">
        <CalloutDemo />
      </r.switch.case>
      <r.switch.case is="card">
        <CardDemo />
      </r.switch.case>
      <r.switch.case is="checkbox">
        <CheckboxDemo />
      </r.switch.case>
      <r.switch.case is="chip">
        <ChipDemo />
      </r.switch.case>
      <r.switch.case is="code">
        <CodeDemo />
      </r.switch.case>
      <r.switch.case is="collapsible">
        <CollapsibleDemo />
      </r.switch.case>
      <r.switch.case is="dialog">
        <DialogDemo />
      </r.switch.case>
      <r.switch.case is="header">
        <HeaderDemo />
      </r.switch.case>
      <r.switch.case is="input">
        <InputDemo />
      </r.switch.case>
      <r.switch.case is="item">
        <ItemDemo />
      </r.switch.case>
      <r.switch.case is="label">
        <LabelDemo />
      </r.switch.case>
      <r.switch.case is="layer">
        <LayerDemo />
      </r.switch.case>
      <r.switch.case is="menu">
        <MenuDemo />
      </r.switch.case>
      <r.switch.case is="popover">
        <PopoverDemo />
      </r.switch.case>
      <r.switch.case is="progress-bar">
        <ProgressBarDemo />
      </r.switch.case>
      <r.switch.case is="radio">
        <RadioDemo />
      </r.switch.case>
      <r.switch.case is="ripple">
        <RippleDemo />
      </r.switch.case>
      <r.switch.case is="select">
        <SelectDemo />
      </r.switch.case>
      <r.switch.case is="sheet">
        <SheetDemo />
      </r.switch.case>
      <r.switch.case is="slider">
        <SliderDemo />
      </r.switch.case>
      <r.switch.case is="spinner">
        <SpinnerDemo />
      </r.switch.case>
      <r.switch.case is="table">
        <TableDemo />
      </r.switch.case>
      <r.switch.case is="text-area">
        <TextAreaDemo />
      </r.switch.case>
      <r.switch.case is="toggle">
        <ToggleDemo />
      </r.switch.case>
      <r.switch.case is="tooltip">
        <TooltipDemo />
      </r.switch.case>
    </r.switch>
  );
};
