"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** "I am 16 or older and I agree to the Terms of use and the Privacy policy", as a checkbox: asked before the first share or sign-in. */
export function TermsCheck({ agreed, onChange, className }: { agreed: boolean; onChange: (agreed: boolean) => void; className?: string }) {
  const { t } = useT();
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 rounded-[20px] bg-fg/[0.055] p-4", className)}>
      <input type="checkbox" className="peer sr-only" checked={agreed} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand",
          agreed ? "border-brand bg-brand text-night" : "border-fg/35",
        )}
      >
        {agreed && <Check className="size-4" strokeWidth={3} />}
      </span>
      <span className="text-[0.9375rem] leading-snug">
        {t.account.agreeCheck[0]}
        <Link href="/terms" className="font-semibold underline underline-offset-2">
          {t.account.agreeCheck[1]}
        </Link>
        {t.account.agreeCheck[2]}
        <Link href="/privacy" className="font-semibold underline underline-offset-2">
          {t.account.agreeCheck[3]}
        </Link>
        {t.account.agreeCheck[4]}
      </span>
    </label>
  );
}
