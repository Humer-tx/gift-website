import { SVGProps } from "react";

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 10l6-5 6 5" />
      <path d="M10 5v0a2 2 0 012-2v0a2 2 0 012 2v0" />
      <path d="M14 5l8 6v9a2 2 0 01-2 2H4a2 2 0 01-2-2V11" />
      <path d="M18.5 14.5a2 2 0 00-2-2H9.5a2 2 0 00-2 2v4a1 1 0 001 1h1" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </svg>
  );
}
