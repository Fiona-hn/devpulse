// React 18.3 稳定版的类型声明中不包含 useFormState / useFormStatus，
// 而 Next.js 14 App Router 内置的 React canary 已提供这两个 Hook。
// 引入 canary 类型声明，避免 TypeScript 报错。
import {} from "react-dom/canary";
