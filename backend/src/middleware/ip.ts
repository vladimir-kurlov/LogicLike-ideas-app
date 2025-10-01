import type { DefaultContext, DefaultState, Middleware } from "koa";
import { config } from "@/config";

export interface IpState extends DefaultState {}
export interface IpContext extends DefaultContext {
  clientIp?: string;
}

function parseXForwardedFor(headerVal: string | undefined | null): string | undefined {
  if (!headerVal) return undefined;
  const first = headerVal.split(",")[0]?.trim();
  return first || undefined;
}

export const ipMiddleware: Middleware<IpState, IpContext> = async (ctx, next) => {
  const xfwd = parseXForwardedFor(ctx.get("x-forwarded-for"));
  const socketIp = ctx.req.socket.remoteAddress ?? undefined;
  ctx.clientIp = config.trustProxy ? xfwd || socketIp : socketIp;
  await next();
};
