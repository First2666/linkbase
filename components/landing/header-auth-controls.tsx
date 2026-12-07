import Link from "next/link";
import { connection } from "next/server";

import { UserMenu } from "@/components/auth/user-menu";
import { buttonClasses } from "@/components/ui/button";
import { auth } from "@/lib/auth/auth";

export async function HeaderAuthControls() {
  await connection();
  const session = await auth();

  if (session?.user?.email) {
    return <UserMenu email={session.user.email} />;
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/sign-in" className={buttonClasses("secondary", "sm")}>
        Log in
      </Link>
      <Link href="/sign-up" className={buttonClasses("primary", "sm")}>
        Sign up free
      </Link>
    </div>
  );
}
