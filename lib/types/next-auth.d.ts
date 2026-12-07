import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id?: string;
    email?: string | null;
    handle?: string | null;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      handle: string | null;
    } & DefaultSession["user"];
  }
}
