import { exampleRouter } from "@/server/api/routers/example";
import { createTRPCRouter } from "@/server/api/trpc";
import { serviceRouter } from "./routers/services";
import { newsRouter } from "./routers/news";
import { documentsRouter } from "./routers/documents";
import { careerRouter } from "./routers/career";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  service: serviceRouter,
  news: newsRouter,
  documents: documentsRouter,
  career: careerRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
