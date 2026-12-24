"use client";

import Icon from "./Icon";

export default function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button type="button" className="btn btn--primary" onClick={() => window.print()}>
      <Icon name="print" width={17} height={17} /> {label}
    </button>
  );
}
