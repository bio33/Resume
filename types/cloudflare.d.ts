declare global {
  interface Env {
    DB: D1Database;
  }

  namespace Cloudflare {
    interface Env {
      DB: D1Database;
    }
  }
}

export {};
