import { useCallback, useEffect, useMemo, useState } from "react";

import { fetchIdeas, voteIdea, type Idea } from "@/api/ideas";

export type LoadState = "idle" | "loading" | "success" | "error";

export const MAX_VOTES = Number(import.meta.env.VITE_MAX_VOTES ?? 10);

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [error, setError] = useState<string>("");
  const [votingId, setVotingId] = useState<number | null>(null);

  useEffect(() => {
    const ac = new AbortController();
    setLoadState("loading");
    fetchIdeas(ac.signal)
      .then((data) => {
        setIdeas(data);
        setLoadState("success");
      })
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(e.message ?? String(e));
        setLoadState("error");
      });
    return () => ac.abort();
  }, []);

  const onVote = useCallback(async (id: number) => {
    setVotingId(id);
    setError("");
    try {
      const updated = await voteIdea(id);
      setIdeas((prev) =>
        prev.map((i) => (i.id === id ? { ...i, votes: updated.votes, canVote: false } : i)),
      );
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      setError(message);
    } finally {
      setVotingId(null);
    }
  }, []);

  const totalVotes = useMemo(() => ideas.reduce((acc, i) => acc + (i.canVote ? 0 : 1), 0), [ideas]);
  const remainingVotes = MAX_VOTES - totalVotes;

  return { ideas, loadState, error, setError, votingId, onVote, remainingVotes } as const;
}
