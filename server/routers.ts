import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createFile, getUserFiles, getFileById, deleteFile } from "./db";
import { storagePut, storageGet } from "./storage";

export const appRouter = router({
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

  files: router({
    list: protectedProcedure.query(({ ctx }) =>
      getUserFiles(ctx.user.id)
    ),
    upload: protectedProcedure
      .input(z.object({
        filename: z.string(),
        fileData: z.instanceof(Buffer),
        mimeType: z.string(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const fileKey = `${ctx.user.id}-files/${Date.now()}-${input.filename}`;
        const { url } = await storagePut(fileKey, input.fileData, input.mimeType);
        
        await createFile({
          userId: ctx.user.id,
          filename: input.filename,
          fileKey,
          url,
          mimeType: input.mimeType,
          fileSize: input.fileData.length,
          description: input.description,
        });
        
        return { success: true, url };
      }),
    delete: protectedProcedure
      .input(z.object({ fileId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const file = await getFileById(input.fileId);
        if (!file || file.userId !== ctx.user.id) {
          throw new Error("File not found or unauthorized");
        }
        
        await deleteFile(input.fileId);
        return { success: true };
      }),
    getDownloadUrl: protectedProcedure
      .input(z.object({ fileId: z.number() }))
      .query(async ({ ctx, input }) => {
        const file = await getFileById(input.fileId);
        if (!file || file.userId !== ctx.user.id) {
          throw new Error("File not found or unauthorized");
        }
        
        const { url } = await storageGet(file.fileKey);
        return { url };
      }),
  }),
});

export type AppRouter = typeof appRouter;
