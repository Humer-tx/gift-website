import { SVGProps } from "react";

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L3 9.5V21h18V9.5L12 2z" />
      <path d="M11 15H9v-2a1 1 0 0 1 1-1h1" />
      <path d="M17 15h-4v-2.5a1.5 1.5 0 0 1 1.5-1.5h1A1.5 1.5 0 0 1 17 12.5V15z" />
      <circle cx="9" cy="17" r="1" />
      <circle cx="15" cy="17" r="1" />
    </svg>
  );
}
