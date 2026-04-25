"use client";

import { useSearchParams } from "next/navigation";
import { Loader2, Music } from "lucide-react";
import { useEffect, useState, Suspense } from "react";

function GenerateInner() {
  const searchParams = useSearchParams();
  const fromSpotify = searchParams.get("connected") === "1";
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!fromSpotify) {
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 2200);
    return () => window.clearTimeout(t);
  }, [fromSpotify]);

  if (!fromSpotify || ready) {
    return (
      <div className="mx-auto w-full max-w-lg space-y-3 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Generate</h1>
        <p className="text-muted-foreground text-sm">
          You&apos;re signed in with Spotify. Build your flow here next.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div
        className="border-primary/20 bg-primary/5 flex size-20 items-center justify-center rounded-2xl border"
        role="status"
        aria-label="Loading"
      >
        <Loader2 className="text-primary size-10 animate-spin" />
      </div>
      <div>
        <p className="text-lg font-medium">Setting things up</p>
        <p className="text-muted-foreground mt-1 flex items-center justify-center gap-1.5 text-sm">
          <Music className="size-3.5" />
          Finishing your Spotify session…
        </p>
      </div>
    </div>
  );
}

export function GenerateView() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16">
      <Suspense
        fallback={
          <div className="text-muted-foreground flex flex-col items-center gap-3">
            <Loader2 className="size-10 animate-spin" />
            <span className="text-sm">Loading…</span>
          </div>
        }
      >
        <GenerateInner />
      </Suspense>
    </div>
  );
}
