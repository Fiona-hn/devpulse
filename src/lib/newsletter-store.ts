// 临时内存存储：项目接入 Prisma + PostgreSQL 后，
// 这里的 addSubscriber / isSubscribed 应改为读写 NewsletterSubscriber 表。
type NewsletterStore = {
  subscribers: Map<string, Date>;
};

const globalForNewsletter = globalThis as unknown as {
  newsletterStore?: NewsletterStore;
};

// 开发环境下挂到 globalThis，避免热更新时内存数据被重置
const store: NewsletterStore =
  globalForNewsletter.newsletterStore ?? {
    subscribers: new Map<string, Date>(),
  };

if (process.env.NODE_ENV !== "production") {
  globalForNewsletter.newsletterStore = store;
}

export async function addSubscriber(email: string): Promise<boolean> {
  if (store.subscribers.has(email)) {
    return false;
  }

  store.subscribers.set(email, new Date());
  return true;
}

export async function isSubscribed(email: string): Promise<boolean> {
  return store.subscribers.has(email);
}
