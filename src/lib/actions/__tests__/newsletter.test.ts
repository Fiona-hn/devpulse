import { describe, expect, it } from "vitest";

import { subscribeNewsletter } from "@/lib/actions/newsletter";
import type { NewsletterFormState } from "@/types/newsletter";

const initialState: NewsletterFormState = {
  status: "idle",
  message: "",
};

function createFormData(email?: string): FormData {
  const formData = new FormData();
  if (email !== undefined) {
    formData.set("email", email);
  }
  return formData;
}

describe("subscribeNewsletter", () => {
  it("should subscribe successfully with a valid email", async () => {
    const result = await subscribeNewsletter(
      initialState,
      createFormData("valid-reader@example.com"),
    );

    expect(result.status).toBe("success");
    expect(result.message).toContain("订阅成功");
    expect(result.errors).toBeUndefined();
  });

  it("should normalize email by trimming and lowercasing", async () => {
    const first = await subscribeNewsletter(
      initialState,
      createFormData("  Normalized.Reader@Example.com  "),
    );
    const second = await subscribeNewsletter(
      first,
      createFormData("normalized.reader@example.com"),
    );

    expect(first.status).toBe("success");
    expect(second.status).toBe("success");
    expect(second.message).toContain("已经订阅过");
  });

  it("should reject an empty email", async () => {
    const result = await subscribeNewsletter(
      initialState,
      createFormData("   "),
    );

    expect(result.status).toBe("error");
    expect(result.errors?.email).toBe("请输入邮箱地址。");
  });

  it("should reject when the email field is missing", async () => {
    const result = await subscribeNewsletter(initialState, createFormData());

    expect(result.status).toBe("error");
    expect(result.errors?.email).toBe("请输入邮箱地址。");
  });

  it("should reject an invalid email format", async () => {
    const result = await subscribeNewsletter(
      initialState,
      createFormData("not-an-email"),
    );

    expect(result.status).toBe("error");
    expect(result.errors?.email).toBe("请输入有效的邮箱地址。");
  });

  it("should reject an overly long email", async () => {
    const longEmail = `${"a".repeat(250)}@example.com`;
    const result = await subscribeNewsletter(
      initialState,
      createFormData(longEmail),
    );

    expect(result.status).toBe("error");
    expect(result.errors?.email).toBe("请输入有效的邮箱地址。");
  });
});
