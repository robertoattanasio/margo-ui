import "react";

type OutgridTrim<Value extends string> = Value extends ` ${infer Rest}` ? Rest : Value;

type OutgridStructureValue = "grid" | "subgrid" | "container" | "none";

type OutgridStructure = Exclude<OutgridTrim<`${"" | OutgridStructureValue}${"" | ` 480:${OutgridStructureValue}`}${"" | ` 640:${OutgridStructureValue}`}${"" | ` 768:${OutgridStructureValue}`}${"" | ` 1080:${OutgridStructureValue}`}`>, "">;

type OutgridBreakValue = "view" | "view-start" | "view-end" | "frame";

type OutgridBreak = Exclude<OutgridTrim<`${"" | OutgridBreakValue}${"" | ` 480:${OutgridBreakValue}`}${"" | ` 640:${OutgridBreakValue}`}${"" | ` 768:${OutgridBreakValue}`}${"" | ` 1080:${OutgridBreakValue}`}`>, "">;

type OutgridPadValue = "frame" | "frame-start" | "frame-end" | "none";

type OutgridPad = Exclude<OutgridTrim<`${"" | OutgridPadValue}${"" | ` 480:${OutgridPadValue}`}${"" | ` 640:${OutgridPadValue}`}${"" | ` 768:${OutgridPadValue}`}${"" | ` 1080:${OutgridPadValue}`}`>, "">;

declare module "react" {
  interface AriaAttributes {
    "data-og"?: OutgridStructure;
    "data-og-break"?: OutgridBreak;
    "data-og-pad"?: OutgridPad;
  }
}
