import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tooltip.css";

export type TooltipAlign = "top" | "bottom" | "left" | "right";
export type TooltipColor = "white" | "black";

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Align */
  align?: TooltipAlign;
  /** Figma: Color */
  color?: TooltipColor;
  /** Figma: Title */
  title?: string;
  /** The description shown in the bubble. */
  label?: string;
  /** Called when close button is clicked */
  onClose?: () => void;
  /** The element the description belongs to. */
  children?: ReactNode;
}

/**
 * A short hint that appears when you hover over or focus an element.
 *
 * If it opened only on `hover`, keyboard users could never see it, so it also opens on `focus`.
 * Don't put buttons or links inside. If people need to interact with it, use Toggletip or Popover.
 */
export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { align = "top", color = "white", title, label, onClose, className, children, ...rest },
  ref,
) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLSpanElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    onClose?.();
  }, [onClose]);

  // Esc 로 닫힌다. 열려 있을 때만 듣는다.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const classes = ["ds-tooltip", `ds-tooltip--${align}`, `ds-tooltip--${color}`, className].filter(Boolean).join(" ");

  return (
    <span
      ref={(node) => {
        holder.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={classes}
      data-testid="ds-tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      {...rest}
    >
      <span className="ds-tooltip__anchor" aria-describedby={label ? id : undefined} tabIndex={0}>
        {children}
      </span>
      {label ? (
        <span id={id} role="tooltip" className="ds-tooltip__bubble" hidden={!open}>
          {title ? <div className="ds-tooltip__title">{title}</div> : null}
          <div className="ds-tooltip__content">{label}</div>
          <button
            type="button"
            className="ds-tooltip__close"
            aria-label="Close tooltip"
            onClick={close}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
              <g id="clear">
                <g id="Vector"></g>
                <path id="Vector_2" d="M22 11.2086L20.7914 10L16 14.7914L11.2086 10L10 11.2086L14.7914 16L10 20.7914L11.2086 22L16 17.2086L20.7914 22L22 20.7914L17.2086 16L22 11.2086Z" fill="currentColor" />
              </g>
            </svg>
          </button>
          <svg className="ds-tooltip__arrow" width="253" height="121" viewBox="0 0 253 121" fill="none" aria-hidden>
            <g id="Union">
              <g id="Union_2">
                <use xlinkHref="#stroke0_435_2692" fill="currentColor" />
                <mask id="stroke1_435_2692" fill="white">
                  <use xlinkHref="#stroke0_435_2692" />
                </mask>
                <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H237C245.837 8.55778 253 15.7212 253 24.5578V104.558C253 113.394 245.837 120.558 237 120.558H16C7.16345 120.558 0 113.394 0 104.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" strokeWidth="2" stroke="#D3D3D3" mask="url(#stroke1_435_2692)" />
              </g>
            </g>
            <defs>
              <path id="stroke0_435_2692" d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" />
            </defs>
          </svg>
        </span>
      ) : null}
    </span>
  );
});
