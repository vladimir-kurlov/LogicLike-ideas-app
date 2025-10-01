import { z } from "zod";

export const VoteParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type VoteParams = z.infer<typeof VoteParamsSchema>;
