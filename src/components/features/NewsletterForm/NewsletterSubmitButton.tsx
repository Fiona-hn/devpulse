"use client";

import type { ReactElement } from "react";
import { useFormStatus } from "react-dom";

export function NewsletterSubmitButton(): ReactElement {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="h-11 w-full rounded-xl bg-pulse text-sm font-semibold text-inverse transition-colors hover:bg-inverse-foreground disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "订阅中…" : "订阅 DevPulse"}
    </button>
  );
}
