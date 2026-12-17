import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { NewsletterForm } from "@/components/features/NewsletterForm";
import type { NewsletterFormState } from "@/types/newsletter";

type SubscribeAction = (
  previousState: NewsletterFormState,
  formData: FormData,
) => Promise<NewsletterFormState>;

const { actionHolder } = vi.hoisted(() => ({
  actionHolder: { current: null as SubscribeAction | null },
}));

vi.mock("@/lib/actions/newsletter", () => ({
  subscribeNewsletter: (
    previousState: NewsletterFormState,
    formData: FormData,
  ): Promise<NewsletterFormState> => {
    if (!actionHolder.current) {
      return Promise.reject(new Error("subscribeNewsletter mock not configured"));
    }
    return actionHolder.current(previousState, formData);
  },
}));

async function useRealSubscribeAction(): Promise<SubscribeAction> {
  const actual = await vi.importActual<{
    subscribeNewsletter: SubscribeAction;
  }>("@/lib/actions/newsletter");
  actionHolder.current = actual.subscribeNewsletter;
  return actual.subscribeNewsletter;
}

function fillEmail(value: string): HTMLElement {
  const input = screen.getByLabelText("邮箱地址");
  fireEvent.change(input, { target: { value } });
  return input;
}

describe("NewsletterForm", () => {
  beforeEach(async () => {
    await useRealSubscribeAction();
  });

  it("should render the email input and submit button", () => {
    render(<NewsletterForm />);

    const input = screen.getByLabelText("邮箱地址");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("name", "email");
    expect(
      screen.getByRole("button", { name: "订阅 DevPulse" }),
    ).toBeInTheDocument();
  });

  it("should show a success message after submitting a valid email", async () => {
    render(<NewsletterForm />);

    fillEmail("form-reader@example.com");
    fireEvent.click(screen.getByRole("button", { name: "订阅 DevPulse" }));

    expect(await screen.findByRole("status")).toHaveTextContent("订阅成功");
    expect(screen.getByLabelText("邮箱地址")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
  });

  it("should show an error message and mark the input invalid for an invalid email", async () => {
    render(<NewsletterForm />);

    const input = fillEmail("not-an-email");
    fireEvent.submit(input.closest("form") as HTMLFormElement);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "请输入有效的邮箱地址。",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "newsletter-status");
  });

  it("should disable the submit button and show pending text while submitting", async () => {
    let resolveAction: ((state: NewsletterFormState) => void) | undefined;
    actionHolder.current = () =>
      new Promise<NewsletterFormState>((resolve) => {
        resolveAction = resolve;
      });

    render(<NewsletterForm />);

    fillEmail("pending-reader@example.com");
    fireEvent.click(screen.getByRole("button", { name: "订阅 DevPulse" }));

    const pendingButton = await screen.findByRole("button", {
      name: "订阅中…",
    });
    expect(pendingButton).toBeDisabled();

    resolveAction?.({
      status: "success",
      message: "订阅成功！每周四我们会把最新内容发到你的邮箱。",
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "订阅 DevPulse" }),
      ).toBeEnabled();
    });
    expect(await screen.findByRole("status")).toHaveTextContent("订阅成功");
  });
});
