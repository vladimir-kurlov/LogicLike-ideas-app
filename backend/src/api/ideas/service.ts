import { Idea } from "@prisma/client";

import { prisma } from "@/prisma";
import { HttpError } from "@/utils/errors";
import { config } from "@/config";

type IdeaWithVote = Pick<Idea, "id" | "title" | "description" | "votesCount"> & {
  voteId: number | null;
};

export const getAllIdeas = async (clientIp: string | undefined) => {
  if (!clientIp) return [];

  const ideas = await prisma.$queryRaw<IdeaWithVote[]>`
    SELECT i.id, i.title, i.description, i."votesCount", v.id as "voteId"
    FROM "Idea" i
    LEFT JOIN "Vote" v
      ON i."id" = v."ideaId"
      AND v."voterIp" = ${clientIp}
    ORDER BY i."votesCount" DESC, i."id" ASC
  `;

  return ideas.map((i) => ({
    id: i.id,
    title: i.title,
    description: i.description,
    votes: i.votesCount,
    canVote: i.voteId === null,
  }));
};

export const addVote = async (ideaId: number, clientIp: string | undefined) => {
  if (!Number.isInteger(ideaId) || ideaId <= 0) {
    throw new HttpError("Invalid idea id", 400);
  }

  if (!clientIp) {
    throw new HttpError("Unable to determine client IP", 400);
  }

  const votedCount = await prisma.vote.groupBy({
    by: ["ideaId"],
    where: { voterIp: clientIp },
    _count: { ideaId: true },
  });

  if (votedCount.length >= config.voteLimitPerIp) {
    throw new HttpError("Vote limit reached for this IP", 409);
  }

  try {
    const [, updated] = await prisma.$transaction([
      prisma.vote.create({ data: { ideaId, voterIp: clientIp } }),
      prisma.idea.update({
        where: { id: ideaId },
        data: { votesCount: { increment: 1 } },
        select: { id: true, votesCount: true },
      }),
    ]);

    return { id: updated.id, votes: updated.votesCount };
  } catch (err: any) {
    if (err.code === "P2002") {
      throw new HttpError("Already voted for this idea from this IP", 409);
    }
    throw err;
  }
};
