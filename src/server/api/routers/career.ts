/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Prisma } from "@prisma/client";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";

/**
 * Default selector for Service.
 * It's important to always explicitly say which fields you want to return in order to not leak extra information
 * @see https://github.com/prisma/prisma/issues/9353
 */
const defaultCareersSelect = Prisma.validator<Prisma.CareerSelect>()({
  id: true,
  company: true,
  title: true,
  dateFrom: true,
  dateTo: true,
  category: true,
  imgUrl: true,
  qualification: true,
  salary: true,
  place: true,
  noOfOpening: true,
  createdAt: true,
  updatedAt: true,
});

export const careerRouter = createTRPCRouter({
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).nullish(),
        offset: z.number().min(0).nullish(),
      })
    )
    .query(async ({ ctx, input }) => {
      /**
       * For pagination docs you can have a look here
       * @see https://trpc.io/docs/useInfiniteQuery
       * @see https://www.prisma.io/docs/concepts/components/prisma-client/pagination
       */
      const limit = input.limit ?? 50;
      const offset = input.offset ?? 0;

      const items = await ctx.prisma.career.findMany({
        select: defaultCareersSelect,
        // get an extra item at the end which we'll use as next cursor
        take: limit + 1,
        skip: offset * limit,
        where: {},
        orderBy: {
          createdAt: "desc",
        },
      });

      let hasNext = false;
      let hasPrev = false;
      let prevOffset: number | undefined;

      if (items.length > limit) {
        hasNext = true;
        items.pop(); // Remove the extra item used for determining next page
      }

      if (offset > 0) {
        hasPrev = true;
        prevOffset = Math.max(offset - limit, 0);
      }

      const nextOffset: number | undefined = offset + limit;

      return {
        items: items,
        hasNext,
        hasPrev,
        prevOffset,
        nextOffset,
      };
    }),

  findbyId: publicProcedure
    .input(
      z.object({
        id: z.string(),
        type: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { id, type } = input;
      const where = type === "slug" ? { slug: id } : { id };

      const service = await ctx.prisma.career.findUnique({
        where: where,
        select: defaultCareersSelect,
      });
      if (!service) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `No service with id '${id}'`,
        });
      }
      return service;
    }),

  create: protectedProcedure
    .input(
      z.object({
        company: z.string(),
        title: z.string(),
        category: z.string(),
        dateFrom: z.string(),
        dateTo: z.string(),
        imgUrl: z.string(),
        qualification: z.string(),
        salary: z.number(),
        place: z.string(),
        noOfOpening: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const data = {
        ...input,
      };

      const news = await ctx.prisma.career.create({
        data: data,
        select: defaultCareersSelect,
      });
      return news;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        company: z.string(),
        title: z.string(),
        dateFrom: z.string(),
        dateTo: z.string(),
        category: z.string(),
        imgUrl: z.string(),
        qualification: z.string(),
        salary: z.number(),
        place: z.string(),
        noOfOpening: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const data = {
        ...input,
      };

      const service = await ctx.prisma.career.update({
        where: {
          id: input.id,
        },
        data: data,
        select: defaultCareersSelect,
      });
      return service;
    }),

  delete: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.prisma.career.delete({
        where: {
          id: input.id,
        },
      });
    }),
});
