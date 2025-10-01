import { prisma } from "@/prisma";
import { HttpError } from "@/utils/errors";
import { config } from "@/config";

export const getAllIdeas = async (clientIp: string | undefined) => {
  const ideas = await prisma.idea.findMany({
    orderBy: [{ votesCount: "desc" }, { id: "asc" }],
    select: { id: true, title: true, description: true, votesCount: true },
  });

  let votedByIp = new Set<number>();
  if (clientIp) {
    const votes = await prisma.vote.findMany({
      where: { voterIp: clientIp },
      select: { ideaId: true },
    });
    votedByIp = new Set(votes.map((v) => v.ideaId));
  }

  return ideas.map((i) => ({
    id: i.id,
    title: i.title,
    description: i.description,
    votes: i.votesCount,
    canVote: clientIp ? !votedByIp.has(i.id) : true,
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
