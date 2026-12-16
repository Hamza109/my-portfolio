"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Copy failed. Select the email above.");
    }
  };

  return (
    <div className='mt-2 flex flex-wrap items-center gap-3'>
      <Button
        onClick={copy}
        className='border-white/20 bg-white/5 text-slate-100 hover:bg-white/10'
      >
        Copy email
      </Button>
      <span role='status' className='text-sm text-emerald-200'>
        {message}
      </span>
    </div>
  );
}
