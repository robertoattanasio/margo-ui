"use client";

import { Select as BaseSelect } from "@base-ui/react/select";

import type { SelectProps } from "./select.type.js";

export const SelectClient = <Multiple extends boolean | undefined = false>({
  busy = false,
  readOnly = false,
  onOpenChange,
  ...rest
}: SelectProps<Multiple>) => {
  const handleOpenChange = (open: boolean, eventDetails: BaseSelect.Root.OpenChangeEventDetails) => {
    if (busy && open) {
      eventDetails.cancel();
      return;
    }

    onOpenChange?.(open, eventDetails);
  };

  return <BaseSelect.Root {...rest} readOnly={readOnly || busy} onOpenChange={handleOpenChange} />;
};
