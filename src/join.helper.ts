export const join = (...values: (string | false | null | undefined)[]) => values.filter(Boolean).join(" ");

export const joinState = <State>(base: string, className?: string | ((state: State) => string | undefined)) => {
  if (typeof className === "function") return (state: State) => join(base, className(state));

  return join(base, className);
};
