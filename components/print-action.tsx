"use client";

import { track } from "../lib/analytics";

export default function PrintAction({
  resource,
  brief = false,
}: {
  resource?: string;
  brief?: boolean;
}) {
  return (
    <button
      type="button"
      className="btn-secondary"
      onClick={() => {
        if (brief) track("rfq_brief_exported", { method: "print" });
        else if (resource)
          track("resource_downloaded", { resource, method: "print" });
        window.print();
      }}
    >
      Print / Save as PDF
    </button>
  );
}
