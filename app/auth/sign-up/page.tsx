"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUpWithEmail } from "../actions";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function SignUpPage() {
  const [state, formAction, pending] = useActionState(signUpWithEmail, undefined);

  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-24">
      <Card className="w-full max-w-sm">
        <h1 className="font-ppmondwest text-[27px] leading-[1.3] tracking-[-0.02em] text-graphite mb-1">
          Create your account
        </h1>
        <p className="text-[15px] text-ash mb-6">
          Add your website and start collecting reviews.
        </p>
        <form action={formAction} className="flex flex-col gap-4">
          <Input label="Name" name="name" type="text" required autoComplete="name" />
          <Input label="Email" name="email" type="email" required autoComplete="email" />
          <Input
            label="Password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
          />
          {state?.error && (
            <p className="text-[13px] text-red-600">{state.error}</p>
          )}
          <Button type="submit" variant="filled" disabled={pending} className="mt-2 w-full">
            {pending ? "Creating account…" : "Sign up"}
          </Button>
        </form>
        <p className="mt-6 text-[13px] text-ash">
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="text-signal-blue">
            Sign in
          </Link>
        </p>
      </Card>
    </main>
  );
}
