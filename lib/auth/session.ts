import { auth } from "@/lib/auth/auth";
import { connectToDatabase } from "@/lib/db/connect";
import { User } from "@/lib/db/models/user";

export interface CurrentUserRecord {
  id: string;
  email: string;
  handle: string | null;
}

export async function getCurrentUserRecord(): Promise<CurrentUserRecord | null> {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  await connectToDatabase();

  const user = await User.findById(session.user.id)
    .select("_id email handle")
    .lean();

  if (!user) {
    return null;
  }

  return {
    id: user._id.toString(),
    email: user.email,
    handle: user.handle ?? null,
  };
}
