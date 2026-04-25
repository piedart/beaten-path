import { ConnectSpotifyButton } from "@/components/connect-spotify-button";

const errorMessage = (code: string) => {
  switch (code) {
    case "access_denied":
      return "Spotify sign-in was cancelled. Try again when you’re ready.";
    case "invalid_state":
    case "token_exchange":
      return "Something went wrong with sign-in. Please try again.";
    default:
      return "Sign-in failed. Please try again.";
  }
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error: errorCode } = await searchParams;

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6">
      {errorCode ? (
        <p
          className="border-destructive/30 bg-destructive/5 text-destructive max-w-md rounded-lg border px-4 py-3 text-center text-sm"
          role="alert"
        >
          {errorMessage(errorCode)}
        </p>
      ) : null}
      <div className="max-w-md space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Beaten Track
        </h1>
        <p className="text-muted-foreground text-balance text-sm sm:text-base">
          Connect your Spotify account to get started. You&apos;ll be asked to
          sign in, then we&apos;ll bring you to the studio.
        </p>
      </div>
      <ConnectSpotifyButton />
    </main>
  );
}
