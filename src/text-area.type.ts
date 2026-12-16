import type { TextAreaControlProps as RibTextAreaControlProps, TextAreaProps as RibTextAreaProps } from "rib-ui";

export type TextAreaOwnProps = {
  active?: boolean;
};

export type TextAreaProps = RibTextAreaProps & TextAreaOwnProps;

export type TextAreaControlProps = RibTextAreaControlProps;
