"use server";

import { nanoid } from "nanoid";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";
import { db } from "@/db";
import { websites } from "@/db/schema";

export type AddWebsiteState = { error?: string } | undefined;

function normalizeUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function addWebsite(
  _prevState: AddWebsiteState,
  formData: FormData
): Promise<AddWebsiteState> {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) redirect("/auth/sign-in");

  const name = String(formData.get("name") ?? "").trim();
  const rawUrl = String(formData.get("url") ?? "").trim();
  const url = normalizeUrl(rawUrl);

  if (!name) return { error: "Give your site a name." };
  if (!url) return { error: "Enter a valid URL, including https://" };

  await db.insert(websites).values({
    ownerId: session.user.id,
    name,
    url,
    slug: nanoid(10),
  });

  revalidatePath("/dashboard");
  return undefined;
}

export async function signOutAction() {
  await getAuth().signOut();
  redirect("/");
}
