import { LoadState, MAX_VOTES } from "@/features/ideas/useIdeas";

type Props = {
  loadState: LoadState;
  remainingVotes: number;
};

export function IdeasHeader({ loadState, remainingVotes }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-3xl px-4 py-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Голосование за идеи</h1>
        {loadState === "success" && (
          <div className="text-sm text-muted-foreground">
            Доступно голосов: {remainingVotes} / {MAX_VOTES}
          </div>
        )}
      </div>
    </header>
  );
}
