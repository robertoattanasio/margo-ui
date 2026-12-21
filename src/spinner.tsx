import { join } from "./join.helper.js";
import { renderElement } from "./render.helper.js";
import type { SpinnerProps } from "./spinner.type.js";

export const Spinner = ({ render, label = "Loading", className, ...rest }: SpinnerProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: {
      role: "status",
      "aria-label": label,
      className: join("margo-spinner", className),
      children: (
        <svg viewBox="0 0 24 24" aria-hidden className="margo-spinner-icon">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
        </svg>
      ),
      ...rest,
    },
  });
