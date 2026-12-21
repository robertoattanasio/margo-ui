"use client";

import { Select as BaseSelect } from "@base-ui/react/select";

import type { SelectProps } from "./select.type.js";

export const SelectClient = ({ busy = false, readOnly = false, onOpenChange, onValueChange, ...rest }: SelectProps) => {
  const handleOpenChange = (open: boolean, eventDetails: BaseSelect.Root.OpenChangeEventDetails) => {
    if (busy && open) {
      eventDetails.cancel();
      return;
    }

    onOpenChange?.(open, eventDetails);
  };

  const handleValueChange = (value: string | null, eventDetails: BaseSelect.Root.ChangeEventDetails) => {
    if (value !== null) onValueChange?.(value, eventDetails);
  };

  return (
    <BaseSelect.Root
      {...rest}
      readOnly={readOnly || busy}
      onOpenChange={handleOpenChange}
      onValueChange={handleValueChange}
    />
  );
};
