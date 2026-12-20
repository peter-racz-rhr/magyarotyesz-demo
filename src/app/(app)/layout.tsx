import { AppGlass } from "./app-glass";
import { CodeCheckPrompt } from "@/components/code-check-prompt";
import { RankUp } from "@/components/rank-up";
import { SignInSheet } from "@/components/sign-in-sheet";
import { PullToRefresh } from "@/components/pull-to-refresh";
import { ViewTransitionDock } from "@/components/view-transition-dock";
import { AppDock } from "./app-dock";

// Every main tab shares the dock; it stays put while the tabs change.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    // Liquid glass for the controls that float over the map.
    <AppGlass>
      <div className="pb-28">{children}</div>
      <PullToRefresh />
      <CodeCheckPrompt />
      <RankUp />
      <SignInSheet />
      <AppDock />
      <ViewTransitionDock />
    </AppGlass>
  );
}
