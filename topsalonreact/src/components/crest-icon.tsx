import * as React from "react";

export function CrestIcon({
  width = 28,
  height = 28,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      width={width}
      height={height}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      {...props}
    >
      <circle cx="24" cy="24" r="20" strokeOpacity={0.7} />
      <path
        d="M16 30l6-14 6 10 8-4-6 14-6-10-8 4z"
        strokeLinecap="square"
        strokeLinejoin="bevel"
      />
      <path d="M18 16h12" strokeOpacity={0.4} />
    </svg>
  );
}
