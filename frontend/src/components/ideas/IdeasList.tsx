import type { Idea } from "@/api/ideas";

import { IdeaCard } from "./IdeaCard";

type Props = {
  ideas: Idea[];
  votingId: number | null;
  onVote: (id: number) => void;
  remainingVotes: number;
};

export function IdeasList({ ideas, votingId, onVote, remainingVotes }: Props) {
  return (
    <div className="grid gap-4">
      {ideas.map((idea) => (
        <IdeaCard
          key={idea.id}
          idea={idea}
          isVoting={votingId === idea.id}
          onVote={onVote}
          remainingVotes={remainingVotes}
        />
      ))}
    </div>
  );
}
