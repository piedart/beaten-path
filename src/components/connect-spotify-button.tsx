"use client";

import { useState } from "react";
import { Music } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HREF = "/api/auth/spotify";
const SWOOSH_MS = 820;

export function ConnectSpotifyButton() {
  const [swooshing, setSwooshing] = useState(false);

  return (
    <div className="relative z-10">
      {swooshing ? (
        <div
          className="pointer-events-none fixed inset-0 z-40 flex items-stretch justify-center overflow-hidden"
          aria-hidden
        >
          <div
            key="swoosh-veil"
            className="animate-connect-swoosh h-[140%] w-[60%] self-center bg-gradient-to-b from-primary/0 via-primary/25 to-primary/0 [animation-fill-mode:forwards] motion-safe:-skew-x-12"
          />
          <svg
            className="text-primary/40 pointer-events-none absolute inset-0 z-10 h-full w-full"
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M -20 120 Q 100 20 200 100 T 420 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="500"
              className="animate-swoosh-stroke"
            />
          </svg>
        </div>
      ) : null}

      <a
        href={HREF}
        onClick={(e) => {
          e.preventDefault();
          if (swooshing) return;
          setSwooshing(true);
          window.setTimeout(() => {
            window.location.assign(HREF);
          }, SWOOSH_MS);
        }}
        className={cn(
          buttonVariants({ size: "lg" }),
          "inline-flex h-12 min-w-[14rem] cursor-pointer gap-2.5 bg-[#1DB954] px-6 text-base font-semibold text-white no-underline hover:bg-[#1ed760] focus-visible:ring-2 focus-visible:ring-[#1DB954]/50 focus-visible:ring-offset-2 focus-visible:outline-none",
          swooshing && "pointer-events-none touch-none"
        )}
        aria-busy={swooshing}
        tabIndex={swooshing ? -1 : 0}
      >
        <Music className="size-5" aria-hidden />
        {swooshing ? "Opening Spotify…" : "Connect with Spotify"}
      </a>
    </div>
  );
}
