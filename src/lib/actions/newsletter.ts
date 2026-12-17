"use server";

import { addSubscriber } from "@/lib/newsletter-store";
import type { NewsletterFormState } from "@/types/newsletter";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254;

function readEmail(formData: FormData): string {
  const value = formData.get("email");
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export async function subscribeNewsletter(
  _previousState: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  const email = readEmail(formData);

  if (email.length === 0) {
    return {
      status: "error",
      message: "请输入邮箱地址。",
      errors: { email: "请输入邮箱地址。" },
    };
  }

  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: "请输入有效的邮箱地址。",
      errors: { email: "请输入有效的邮箱地址。" },
    };
  }

  try {
    const created = await addSubscriber(email);

    if (!created) {
      return {
        status: "success",
        message: "这个邮箱已经订阅过了，无需重复订阅。",
      };
    }

    return {
      status: "success",
      message: "订阅成功！每周四我们会把最新内容发到你的邮箱。",
    };
  } catch (error: unknown) {
    console.error("[newsletter] 订阅失败", error);
    return {
      status: "error",
      message: "订阅失败，请稍后重试。",
    };
  }
}
