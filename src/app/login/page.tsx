"use client";

import { ArrowLeft, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AccountSignIn } from "@/components/account-sign-in";
import { ActionButton } from "@/components/onboarding/action-button";
import { BACK, FORWARD, PageTransition } from "@/components/page-transition";
import { TermsCheck } from "@/components/terms-check";
import { useT } from "@/lib/i18n";
import { hasAcceptedTerms, markTermsAccepted } from "@/lib/onboarding";
import { loadAuthOptions, scheduleSync, useAccount } from "@/lib/sync";
import { cn } from "@/lib/utils";

/** Sign in or create an account on a page of its own (a link people can find and share); the same as the sheet that opens before sharing. */
export default function LoginPage() {
  const { t } = useT();
  const router = useRouter();
  const account = useAccount();
  const signedIn = account.google || account.email;
  // Read on the phone only, so the server's page and the first render match.
  const [needTerms, setNeedTerms] = useState(false);
  const [agreed, setAgreed] = useState(false);
  useEffect(() => {
    void loadAuthOptions();
    queueMicrotask(() => setNeedTerms(!hasAcceptedTerms()));
  }, []);

  const done = () => {
    if (needTerms) {
      markTermsAccepted();
      scheduleSync(100);
    }
    router.replace("/map", { transitionTypes: FORWARD });
  };

  return (
    <PageTransition>
      <main className="mx-auto w-full max-w-md px-5 pt-[max(env(safe-area-inset-top),1rem)] pb-16">
        <div className="flex h-11 items-center">
          <Link href="/map" transitionTypes={BACK} className="-ml-2 inline-flex h-11 items-center gap-1 rounded-full pr-3 pl-1.5 text-[0.9375rem] text-brand active:opacity-60">
            <ArrowLeft className="size-[1.125rem]" strokeWidth={2} aria-hidden /> {t.tabs.map}
          </Link>
        </div>
        <h1 className="mt-1 px-1 text-[2rem] leading-tight font-bold tracking-tight">{t.account.loginTitle}</h1>
        <p className="mt-2 px-1 text-[1rem] leading-snug text-haze">{t.account.loginBody}</p>

        {signedIn ? (
          <div className="mt-8 flex flex-col gap-4">
            <p className="flex items-center gap-2 rounded-[20px] bg-fg/[0.055] p-4 text-[1rem] font-semibold">
              <CircleCheck className="size-5 text-good" aria-hidden /> {t.account.loginDone}
            </p>
            <ActionButton onClick={() => router.replace("/map", { transitionTypes: FORWARD })}>{t.account.toMap}</ActionButton>
          </div>
        ) : (
          <>
            {needTerms && <TermsCheck className="mt-6" agreed={agreed} onChange={setAgreed} />}
            <div className={cn("transition-opacity", needTerms && !agreed && "opacity-40")} inert={needTerms && !agreed}>
              <AccountSignIn className="mt-5" onDone={done} />
            </div>
          </>
        )}
      </main>
    </PageTransition>
  );
}
