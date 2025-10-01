import type { Middleware } from "koa";
import { ZodError } from "zod";

export const errorHandler: Middleware = async (ctx, next) => {
  try {
    await next();
  } catch (err: any) {
    if (err instanceof ZodError) {
      ctx.status = 400;
      ctx.body = {
        error: err.name || "BadRequest",
        message: err.message || "Invalid request",
        issues: err.issues.map((i) => ({ path: i.path, message: i.message })),
      };
    } else {
      const status = err.status ?? err.statusCode ?? 500;
      ctx.status = status;
      ctx.body = {
        error: err.name || "Error",
        message: err.message || "Internal Server Error",
      };
      if (status === 500) {
        console.error(err);
      }
    }
  }
};
