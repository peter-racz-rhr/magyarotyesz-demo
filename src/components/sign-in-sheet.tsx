"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountSignIn } from "@/components/account-sign-in";
import { ActionButton } from "@/components/onboarding/action-button";
import { useT } from "@/lib/i18n";
import { hasAcceptedTerms, markTermsAccepted } from "@/lib/onboarding";
import { loadAuthOptions, scheduleSync, setSignInAsked, useCanShare, useSignInAsked } from "@/lib/sync";
import { cn } from "@/lib/utils";

/*
  Opens the first time someone tries to add something (a place, a code, a vote). Looking around needs
  nothing; sharing needs the terms agreed to (with the age check) and, when the server asks for it, an account.
*/
export function SignInSheet() {
  const { t } = useT();
  const open = useSignInAsked();
  const reduce = useReducedMotion();
  const signedIn = useCanShare();
  const [agreed, setAgreed] = useState(false);
  // Read when the sheet opens (it only renders on the phone, never on the server).
  const needTerms = open && !hasAcceptedTerms();
  const close = () => {
    setSignInAsked(false);
    setAgreed(false);
  };
  const accept = () => {
    if (needTerms) {
      markTermsAccepted();
      // The next sync tells the server which version was agreed to.
      scheduleSync(100);
    }
    close();
  };

  useEffect(() => {
    void loadAuthOptions();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="sign-in" className="fixed inset-0 z-[90] flex items-end justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}>
          <button type="button" aria-label={t.account.later} onClick={close} className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-in-title"
            className="relative w-full max-w-md rounded-t-[32px] bg-night px-6 pt-3 pb-[max(env(safe-area-inset-bottom),1.25rem)] shadow-[0_-12px_40px_rgb(0_0_0/0.35)]"
            initial={{ y: reduce ? 0 : "100%" }}
            animate={{ y: 0 }}
            exit={{ y: reduce ? 0 : "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            <div aria-hidden className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-fg/20" />
            <span className="grid size-12 place-items-center rounded-full bg-brand/15 text-brand">
              <UserRound className="size-6" aria-hidden />
            </span>
            <h2 id="sign-in-title" className="mt-4 text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">
              {signedIn ? t.account.agreeTitle : t.account.shareTitle}
            </h2>
            <p className="mt-2 text-[1rem] leading-snug text-haze">{signedIn ? t.account.agreeBody : t.account.shareBody}</p>
            {needTerms && (
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-[20px] bg-fg/[0.055] p-4">
                <input type="checkbox" className="peer sr-only" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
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
            )}
            {signedIn ? (
              <ActionButton className="mt-5" disabled={needTerms && !agreed} onClick={accept}>
                {t.account.agreeGo}
              </ActionButton>
            ) : (
              <div className={cn("transition-opacity", needTerms && !agreed && "opacity-40")} inert={needTerms && !agreed}>
                <AccountSignIn className="mt-5" onDone={accept} />
              </div>
            )}
            <button type="button" onClick={close} className="mt-3 h-12 w-full rounded-full text-[1rem] font-semibold text-haze active:opacity-70">
              {t.account.later}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
