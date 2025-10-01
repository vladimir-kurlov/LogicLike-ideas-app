import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";
import cors from "@koa/cors";

import { errorHandler } from "@/middleware/error";
import { ipMiddleware } from "@/middleware/ip";

import { ideasRouter } from "@/api/ideas/router";

export function createApp() {
  const app = new Koa();
  const router = new Router();

  app.use(errorHandler);
  app.use(cors());
  app.use(bodyParser());
  app.use(ipMiddleware);

  app.use(router.routes());
  app.use(router.allowedMethods());

  const ideas = ideasRouter();
  app.use(ideas.routes());
  app.use(ideas.allowedMethods());

  return app;
}
