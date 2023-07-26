/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Prisma } from "@prisma/client";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import {
  createTRPCRouter,
  publicProcedure,
  protectedProcedure,
} from "@/server/api/trpc";

/**
 * Default selector for Service.
 * It's important to always explicitly say which fields you want to return in order to not leak extra information
 * @see https://github.com/prisma/prisma/issues/9353
 */
const defaultServiceSelect = Prisma.validator<Prisma.ServiceSelect>()({
  id: true,
  title: true,
  content: true,
  iconUrl: true,
  createdAt: true,
  updatedAt: true,
});

export const serviceRouter = createTRPCRouter({
  create: protectedProcedure
    .input(
      z.object({
        id: z.string().uuid().optional(),
        title: z.string().min(1).max(32),
        content: z.string().min(1),
        iconUrl: z.string().optional(),
      })
      
    )
    .mutation(async ({ ctx, input }) => {
      const data = {
        ...input,
      };

      const service = await ctx.prisma.service.create({
        data: data,
        select: defaultServiceSelect,
      });
      return service;
    }),

 
});
