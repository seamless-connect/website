import type { CSSProperties } from "react";

/**
 * The Seamline mark: a 16-unit tile split by an S-shaped seam. The top half takes
 * --mark-a (ink or paper text), the lower half --mark-b (iris), and the seam is
 * stroked in --mark-gap, which must match the surface it sits on.
 */
export default function SeamlineMark({ size = 32, seam, className, label }: { size?: number; seam?: number; className?: string; label?: string }) {
  const style = seam === undefined ? undefined : ({ "--mark-seam": seam } as CSSProperties);
  return (
    <svg
      className={className ? `seamline-mark ${className}` : "seamline-mark"}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path className="seamline-a" d="M0 0H16V4H6A2 2 0 0 0 6 8H10A2 2 0 0 1 10 12H0Z" />
      <path className="seamline-b" d="M16 4V16H0V12H10A2 2 0 0 0 10 8H6A2 2 0 0 1 6 4Z" />
      <path className="seamline-seam" d="M16 4H6A2 2 0 0 0 6 8H10A2 2 0 0 1 10 12H0" />
    </svg>
  );
}
