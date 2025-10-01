-- Add votesCount column with default
ALTER TABLE "Idea" ADD COLUMN "votesCount" INTEGER NOT NULL DEFAULT 0;

-- Backfill from existing Vote rows
UPDATE "Idea" i
SET "votesCount" = sub.cnt
FROM (
  SELECT "ideaId", COUNT(*)::int AS cnt
  FROM "Vote"
  GROUP BY "ideaId"
) sub
WHERE sub."ideaId" = i.id;

-- Index for sorting by votesCount
CREATE INDEX "Idea_votesCount_idx" ON "Idea"("votesCount" DESC);
