import Router from "@koa/router";

import { addVote, getAllIdeas } from "./service";
import { VoteParamsSchema } from "./schemas";

export function ideasRouter() {
  const router = new Router<any, { clientIp?: string }>({ prefix: "/ideas" });

  router.get("/", async (ctx) => {
    const ideas = await getAllIdeas(ctx.clientIp);
    ctx.body = ideas;
  });

  router.post("/:id/vote", async (ctx) => {
    const { id: ideaId } = VoteParamsSchema.parse(ctx.params);
    ctx.body = await addVote(ideaId, ctx.clientIp);
  });

  return router;
}
