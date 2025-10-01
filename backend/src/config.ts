export const config = {
  port: Number(process.env.PORT ?? 4000),
  voteLimitPerIp: Number(process.env.VOTE_LIMIT_PER_IP ?? 10),
  trustProxy: String(process.env.TRUST_PROXY ?? "true").toLowerCase() === "true",
};
