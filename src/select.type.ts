import type { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentProps, ReactNode } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type SelectOption = {
  value: string;
  label: ReactNode;
};

export type SelectProps = Omit<BaseSelect.Root.Props<string>, "multiple" | "readOnly" | "onValueChange"> &
  MargoBusyProps & {
    onValueChange?: (value: string, eventDetails: BaseSelect.Root.ChangeEventDetails) => void;
  };

export type SelectOwnProps = {
  active?: boolean;
};

export type SelectControlProps = ComponentProps<"button"> & SelectOwnProps;

export type SelectValueProps = Omit<ComponentProps<"span">, "children"> & { placeholder?: ReactNode };

export type SelectIconProps = ComponentProps<"span"> & MargoProps;

export type SelectContentProps = ComponentProps<"div">;

export type SelectItemProps = ComponentProps<"div"> & { value: string; disabled?: boolean };
