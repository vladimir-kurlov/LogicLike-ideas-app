import { createServer } from "http";
import { createHttpTerminator } from "http-terminator";

import { createApp } from "@/app";

const PORT = Number(process.env.PORT ?? 4000);

const app = createApp();
const server = createServer(app.callback());
const terminator = createHttpTerminator({ server });

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${PORT}`);
});

process.on("SIGTERM", async () => {
  await terminator.terminate();
});

process.on("SIGINT", async () => {
  await terminator.terminate();
});
