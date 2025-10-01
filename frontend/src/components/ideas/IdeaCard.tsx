import { ThumbsUp, Loader2, Check } from "lucide-react";

import type { Idea } from "@/api/ideas";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  idea: Idea;
  isVoting: boolean;
  onVote: (id: number) => void;
  remainingVotes: number;
};

export function IdeaCard({ idea, isVoting, onVote, remainingVotes }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{idea.title}</CardTitle>
        <CardDescription>{idea.description}</CardDescription>
      </CardHeader>
      <CardFooter className="justify-between gap-2">
        <div className="text-sm">
          Всего голосов: <span className="font-medium">{idea.votes}</span>
        </div>
        <Button
          disabled={isVoting || !idea.canVote || remainingVotes === 0}
          onClick={() => onVote(idea.id)}
          className={`${!idea.canVote ? "bg-green-600 text-white hover:bg-green-700 disabled:opacity-100" : ""}`}
        >
          {isVoting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : !idea.canVote ? (
            <Check className="mr-2 h-4 w-4" />
          ) : (
            <ThumbsUp className="mr-2 h-4 w-4" />
          )}
          Голос
        </Button>
      </CardFooter>
    </Card>
  );
}
