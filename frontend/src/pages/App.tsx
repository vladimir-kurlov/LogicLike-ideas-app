import { Loader2 } from "lucide-react";

import { IdeasHeader } from "@/components/ideas/IdeasHeader";
import { IdeasList } from "@/components/ideas/IdeasList";
import { ErrorToast } from "@/components/ui/error";
import { useIdeas } from "@/features/ideas/useIdeas";

export function App() {
  const { ideas, loadState, error, votingId, onVote, remainingVotes } = useIdeas();

  return (
    <div className="min-h-screen">
      <IdeasHeader loadState={loadState} remainingVotes={remainingVotes} />
      <main className="mx-auto max-w-3xl px-4 py-8">
        {loadState === "loading" && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Загрузка идей…
          </div>
        )}
        {loadState === "error" && (
          <div className="text-md text-destructive">{error || "Не удалось загрузить идеи"}</div>
        )}
        {loadState === "success" &&
          (ideas.length > 0 ? (
            <IdeasList
              ideas={ideas}
              votingId={votingId}
              onVote={onVote}
              remainingVotes={remainingVotes}
            />
          ) : (
            <div className="text-muted-foreground text-md">Идей пока нет...</div>
          ))}
      </main>
      <ErrorToast message={error} />
    </div>
  );
}
