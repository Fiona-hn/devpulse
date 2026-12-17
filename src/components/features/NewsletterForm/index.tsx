"use client";

import type { ReactElement } from "react";
import { useFormState } from "react-dom";

import { NewsletterSubmitButton } from "@/components/features/NewsletterForm/NewsletterSubmitButton";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import type { NewsletterFormState } from "@/types/newsletter";

const INITIAL_STATE: NewsletterFormState = {
  status: "idle",
  message: "",
};

export function NewsletterForm(): ReactElement {
  const [state, formAction] = useFormState(subscribeNewsletter, INITIAL_STATE);

  const emailError = state.errors?.email;
  const isError = state.status === "error";
  const statusMessage = emailError ?? state.message;

  return (
    <form action={formAction} className="mt-5 space-y-2">
      <label htmlFor="newsletter-email" className="sr-only">
        邮箱地址
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        aria-invalid={isError}
        aria-describedby={statusMessage ? "newsletter-status" : undefined}
        className="h-11 w-full rounded-xl border border-inverse-foreground/15 bg-inverse-foreground/10 px-3.5 text-sm text-inverse-foreground outline-none transition placeholder:text-inverse-foreground/45 focus:border-pulse focus:ring-2 focus:ring-pulse/20 aria-[invalid=true]:border-red-400"
      />
      <NewsletterSubmitButton />
      {statusMessage ? (
        <p
          id="newsletter-status"
          role={isError ? "alert" : "status"}
          className={`text-xs leading-5 ${
            isError ? "text-red-300" : "text-pulse"
          }`}
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
