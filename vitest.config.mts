import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Next.js 14 App Router 在构建时使用内置的 React canary（提供 useFormState / useFormStatus），
// 而项目安装的 react-dom 18.3 稳定版没有这些 Hook。
// 这里将 react / react-dom 统一指向 Next.js 内置的 canary 版本，保证测试与运行时一致。
const nextReactRoot = new URL(
  "./node_modules/next/dist/compiled/",
  import.meta.url,
);

function nextCompiled(file: string): string {
  return fileURLToPath(new URL(file, nextReactRoot));
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // @testing-library/react 默认会被外部化（externalize）而绕过下面的别名，
      // 显式指向其 ESM 入口，让它的 react / react-dom 导入也走同一套 canary 别名。
      {
        find: /^@testing-library\/react$/,
        replacement: fileURLToPath(
          new URL(
            "./node_modules/@testing-library/react/dist/@testing-library/react.esm.js",
            import.meta.url,
          ),
        ),
      },
      // Next.js 内置的 react-dom/client.js 内部使用 require('react-dom')，
      // 在 Vitest 中会被 Node 解析回稳定版；直接指向 canary 的 react-dom 入口即可。
      {
        find: /^react-dom\/client$/,
        replacement: nextCompiled("react-dom/index.js"),
      },
      // Testing Library 仅把 react-dom/test-utils 作为 React.act 的回退；
      // Next.js 未打包其开发版，canary 的 react 已经直接导出 act。
      {
        find: /^react-dom\/test-utils$/,
        replacement: nextCompiled("react/index.js"),
      },
      {
        find: /^react-dom$/,
        replacement: nextCompiled("react-dom/index.js"),
      },
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: nextCompiled("react/jsx-dev-runtime.js"),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: nextCompiled("react/jsx-runtime.js"),
      },
      {
        find: /^react$/,
        replacement: nextCompiled("react/index.js"),
      },
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/__tests__/**/*.test.{ts,tsx}"],
  },
});
