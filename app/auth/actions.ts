"use server";

import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";

export type AuthActionState = { error?: string } | undefined;

export async function signUpWithEmail(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "");
  const name = String(formData.get("name") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await getAuth().signUp.email({ email, name, password });
  if (error) return { error: error.message };
  redirect("/dashboard");
}

export async function signInWithEmail(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await getAuth().signIn.email({ email, password });
  if (error) return { error: error.message };
  redirect("/dashboard");
}
