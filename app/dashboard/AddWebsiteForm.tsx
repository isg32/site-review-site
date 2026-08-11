"use client";

import { useActionState } from "react";
import { addWebsite } from "./actions";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function AddWebsiteForm() {
  const [state, formAction, pending] = useActionState(addWebsite, undefined);

  return (
    <form action={formAction} className="flex flex-col sm:flex-row gap-4 sm:items-end">
      <div className="flex-1">
        <Input label="Site name" name="name" placeholder="My landing page" required />
      </div>
      <div className="flex-1">
        <Input label="Website URL" name="url" placeholder="https://example.com" required />
      </div>
      <Button type="submit" variant="filled" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Adding…" : "Add website"}
      </Button>
      {state?.error && <p className="text-[13px] text-red-600 sm:ml-2">{state.error}</p>}
    </form>
  );
}
