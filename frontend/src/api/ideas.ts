export type Idea = {
  id: number;
  title: string;
  description: string;
  votes: number;
  canVote: boolean;
};

export async function fetchIdeas(signal?: AbortSignal): Promise<Idea[]> {
  const res = await fetch(`/ideas`, { signal });
  if (!res.ok) {
    throw new Error(`Не удалось загрузить идеи (${res.status})`);
  }
  return res.json();
}

export async function voteIdea(id: number): Promise<{ id: number; votes: number }> {
  const res = await fetch(`/ideas/${id}/vote`, { method: "POST" });
  if (!res.ok) {
    let message = `Не удалось проголосовать (${res.status})`;
    if (res.status === 409) {
      message = "Достигнут лимит голосов, либо вы уже голосовали за эту идею";
    }
    throw new Error(message);
  }
  return res.json();
}
