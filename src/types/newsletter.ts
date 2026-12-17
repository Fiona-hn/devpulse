export type NewsletterFormStatus = "idle" | "success" | "error";

export type NewsletterFieldErrors = {
  email?: string;
};

export type NewsletterFormState = {
  status: NewsletterFormStatus;
  message: string;
  errors?: NewsletterFieldErrors;
};
