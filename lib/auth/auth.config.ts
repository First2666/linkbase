import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/sign-in",
  },
  session: {
    strategy: "jwt",
  },
  providers: [],
  callbacks: {
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.handle = user.handle ?? null;
      }

      if (trigger === "update" && session && typeof session === "object") {
        const updated = session as { handle?: string | null };
        if ("handle" in updated) {
          token.handle = updated.handle ?? null;
        }
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === "string" ? token.id : "";
        session.user.email =
          typeof token.email === "string" ? token.email : session.user.email ?? "";
        session.user.handle =
          typeof token.handle === "string" ? token.handle : null;
      }
      return session;
    },
  },
};
