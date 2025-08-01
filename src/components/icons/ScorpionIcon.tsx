import type { SVGProps } from "react";

export function ScorpionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 13.5a1 1 0 0 1 0-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2.5" />
      <path d="M6.5 13H11a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H7.5a1 1 0 0 1-1-1V14" />
      <path d="m15.5 13.5 1-1c.5-.5.5-1.5 0-2l-1-1c-.5-.5-1.5-.5-2 0l-1 1c-.5.5-.5 1.5 0 2l1 1c.5.5 1.5.5 2 0Z" />
      <path d="M19.5 9.5a1 1 0 0 1 0-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-2.5" />
      <path d="M14 8V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-3.5" />
      <path d="M4 18h2" />
      <path d="m9 18h2" />
    </svg>
  );
}
