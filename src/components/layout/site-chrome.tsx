"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/shirwell/site-footer";
import { AppleMusicMiniPlayer } from "@/components/shirwell/apple-music-mini-player";
import { LazyAiSupportChat } from "@/components/support/lazy-ai-support-chat";

/** Hides consumer chrome on standalone routes with their own full-screen UI. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const isStandalonePolicyPage = pathname === "/policies";

  if (isAdmin || isStandalonePolicyPage) {
    return <>{children}</>;
  }

  return (
    <>
      {children}
      <SiteFooter />
      <AppleMusicMiniPlayer />
      <LazyAiSupportChat />
    </>
  );
}
