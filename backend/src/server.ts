import app from "./app";
import { env } from "./config/env";
import { prisma } from "./config/prisma";
import { disconnectRedis } from "./config/redis";

const server = app.listen(env.PORT, () => {
  // Keep startup logs concise and useful for ops visibility.
  console.log(`Server running on http://localhost:${env.PORT}`);
});

const shutdown = async () => {
  await prisma.$disconnect();
  await disconnectRedis();
  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  process.exit(1);
});
