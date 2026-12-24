import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "check"
  | "arrow"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "whatsapp"
  | "chevron"
  | "menu"
  | "close"
  | "shield"
  | "file"
  | "flask"
  | "drop"
  | "leaf"
  | "wheat"
  | "milk"
  | "sparkle"
  | "export"
  | "cap"
  | "calendar"
  | "print"
  | "external";

const paths: Record<IconName, ReactNode> = {
  check: <path d="M4 12.5l5 5L20 6.5" />,
  arrow: <path d="M4 12h15m0 0l-6-6m6 6l-6 6" />,
  phone: (
    <path d="M5 3.5h3.2l1.6 4-2 1.5a13 13 0 006.7 6.7l1.5-2 4 1.6V19a2 2 0 01-2.2 2A16.5 16.5 0 013 5.7 2 2 0 015 3.5z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11.5A7 7 0 005 9.5C5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  whatsapp: (
    <path d="M20.5 11.6a8.4 8.4 0 01-12.4 7.4L3.5 20.5l1.5-4.5A8.4 8.4 0 1120.5 11.6zM8.7 8.3c-.3.1-.8.5-1 1.2-.2.8.2 1.8.9 2.8a9.6 9.6 0 004.4 3.4c1 .3 1.9.2 2.5-.3.5-.4.7-1.1.6-1.4l-1.7-.8-.9.8a7.5 7.5 0 01-2.8-2.8l.8-.9-.8-1.7c-.3-.2-1.6-.5-2-.3z" />
  ),
  chevron: <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.5-3.1 8.1-7.5 9.5-4.4-1.4-7.5-5-7.5-9.5V6L12 3z" />
      <path d="M8.8 12.2l2.3 2.3 4.2-4.5" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  flask: (
    <>
      <path d="M9.5 3h5M10.5 3v6L5 19a1.6 1.6 0 001.4 2h11.2A1.6 1.6 0 0019 19l-5.5-10V3" />
      <path d="M8 15h8" />
    </>
  ),
  drop: <path d="M12 3s6.2 6.6 6.2 11a6.2 6.2 0 11-12.4 0C5.8 9.6 12 3 12 3z" />,
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 14-14 1 9-4 14-12 14H5z" />
      <path d="M5 19c3-5 7-8 11-10" />
    </>
  ),
  wheat: (
    <>
      <path d="M12 21V8" />
      <path d="M12 12c-3 0-4-2-4-5 3 0 4 2 4 5zm0 0c3 0 4-2 4-5-3 0-4 2-4 5zm0 4c-3 0-4-2-4-5 3 0 4 2 4 5zm0 0c3 0 4-2 4-5-3 0-4 2-4 5z" />
    </>
  ),
  milk: (
    <>
      <path d="M8 3h8l2 5v12H6V8l2-5z" />
      <path d="M6 10h12M9 3v7" />
    </>
  ),
  sparkle: (
    <path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7L12 3z" />
  ),
  export: (
    <>
      <path d="M12 15V4m0 0L8 8m4-4l4 4" />
      <path d="M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
    </>
  ),
  cap: (
    <>
      <path d="M3 9.5L12 5l9 4.5-9 4.5-9-4.5z" />
      <path d="M7 12v4.5c1.4 1.2 3.1 1.8 5 1.8s3.6-.6 5-1.8V12M21 9.5V15" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  print: (
    <>
      <path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
      <rect x="7" y="14" width="10" height="7" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </>
  ),
};

export default function Icon({
  name,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export const SERVICE_ICONS: Record<string, IconName> = {
  "food-testing": "wheat",
  "water-testing": "drop",
  "nutraceutical-testing": "flask",
  "milk-dairy-testing": "milk",
  "cosmetics-herbal-testing": "leaf",
  "shelf-life-studies": "calendar",
  "export-testing": "export",
  "training-support": "cap",
};
