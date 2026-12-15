import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// 每个测试结束后清理 DOM，避免用例之间相互影响
afterEach(() => {
  cleanup();
});
