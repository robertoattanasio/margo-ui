import { ButtonMenu } from "../../index.js";
import info from "../../package.json";
import { usePlaygroundTab } from "../screens/playground.hook.js";

export const Tabs = () => {
  return (
    <nav data-og-col="1/13 768:1/4" className="playground-tabs">
      <p
        style={{
          marginBottom: "0.75rem",
          color: "var(--margo-color-muted)",
          fontSize: "0.625rem",
          textTransform: "uppercase",
        }}
      >
        Margo UI {info.version}
      </p>
      <Tab name="accordion">Accordion</Tab>
      <Tab name="blockquote">Blockquote</Tab>
      <Tab name="border-glow">BorderGlow</Tab>
      <Tab name="button">Button</Tab>
      <Tab name="button-group">ButtonGroup</Tab>
      <Tab name="button-index">ButtonIndex</Tab>
      <Tab name="button-menu">ButtonMenu</Tab>
      <Tab name="button-micro">ButtonMicro</Tab>
      <Tab name="button-square">ButtonSquare</Tab>
      <Tab name="callout">Callout</Tab>
      <Tab name="card">Card</Tab>
      <Tab name="checkbox">Checkbox</Tab>
      <Tab name="chip">Chip</Tab>
      <Tab name="code">Code</Tab>
      <Tab name="collapsible">Collapsible</Tab>
      <Tab name="dialog">Dialog</Tab>
      <Tab name="header">Header</Tab>
      <Tab name="input">Input</Tab>
      <Tab name="item">Item</Tab>
      <Tab name="label">Label</Tab>
      <Tab name="layer">Layer</Tab>
      <Tab name="menu">Menu</Tab>
      <Tab name="popover">Popover</Tab>
      <Tab name="progress-bar">ProgressBar</Tab>
      <Tab name="radio">Radio</Tab>
      <Tab name="ripple">Ripple</Tab>
      <Tab name="select">Select</Tab>
      <Tab name="sheet">Sheet</Tab>
      <Tab name="slider">Slider</Tab>
      <Tab name="spinner">Spinner</Tab>
      <Tab name="table">Table</Tab>
      <Tab name="text-area">TextArea</Tab>
      <Tab name="toggle">Toggle</Tab>
      <Tab name="tooltip">Tooltip</Tab>
    </nav>
  );
};

const Tab = ({ name, children }: { name: string; children: string }) => {
  const tab = usePlaygroundTab();

  return (
    <ButtonMenu render={<a href={`#${name}`} />} active={tab === name} aria-current={tab === name && "page"}>
      <ButtonMenu.Label>{children}</ButtonMenu.Label>
    </ButtonMenu>
  );
};
