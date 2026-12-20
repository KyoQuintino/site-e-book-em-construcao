import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { listAdminProducts, saveAdminProduct, deleteAdminProduct } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  catalog: router({
    publicList: publicProcedure.query(async () => {
      const rows = await listAdminProducts();
      return rows.map((row) => ({ id: row.id, data: JSON.parse(row.data) as Record<string, unknown> }));
    }),
  }),

  admin: router({
    catalog: router({
      list: adminProcedure.query(async () => {
        const rows = await listAdminProducts();
        return rows.map((row) => ({ id: row.id, data: JSON.parse(row.data) as Record<string, unknown>, updatedAt: row.updatedAt }));
      }),
      save: adminProcedure.input(z.object({
        id: z.string().min(1).max(120),
        data: z.object({
          title: z.string().min(1).max(180),
          category: z.string().min(1).max(100),
          price: z.string().min(1).max(40),
          description: z.string().max(3000),
          image: z.string().max(2000).optional().or(z.literal("")),
          hotmart: z.string().max(2000).optional().or(z.literal("")),
          kiwify: z.string().max(2000).optional().or(z.literal("")),
        }),
      })).mutation(async ({ input }) => saveAdminProduct(input.id, JSON.stringify(input.data))),
      remove: adminProcedure.input(z.object({ id: z.string().min(1).max(120) })).mutation(async ({ input }) => deleteAdminProduct(input.id)),
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
