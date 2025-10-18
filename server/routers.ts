import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getUserPlatforms,
  toggleUserPlatform,
  getUserFeedItems,
  getUserNotifications,
  markNotificationAsRead,
  getUserMessages,
  markMessageAsRead,
  updateUserSettings,
  getAllPlatforms,
  getUser,
} from "./db";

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

  // Platform Management
  platforms: router({
    list: publicProcedure.query(async () => {
      return getAllPlatforms();
    }),

    getUserPlatforms: protectedProcedure.query(async ({ ctx }) => {
      return getUserPlatforms(ctx.user.id);
    }),

    toggle: protectedProcedure
      .input(z.object({
        platformId: z.string(),
        isActive: z.boolean(),
      }))
      .mutation(async ({ ctx, input }) => {
        await toggleUserPlatform(ctx.user.id, input.platformId, input.isActive);
        return { success: true };
      }),
  }),

  // Feed Management
  feeds: router({
    list: protectedProcedure
      .input(z.object({
        platformId: z.string().optional(),
        limit: z.number().default(50),
      }))
      .query(async ({ ctx, input }) => {
        return getUserFeedItems(ctx.user.id, input.platformId, input.limit);
      }),
  }),

  // Notifications
  notifications: router({
    list: protectedProcedure
      .input(z.object({
        limit: z.number().default(50),
      }))
      .query(async ({ ctx, input }) => {
        return getUserNotifications(ctx.user.id, input.limit);
      }),

    markAsRead: protectedProcedure
      .input(z.object({
        notificationId: z.string(),
      }))
      .mutation(async ({ input }) => {
        await markNotificationAsRead(input.notificationId);
        return { success: true };
      }),
  }),

  // Messages
  messages: router({
    list: protectedProcedure
      .input(z.object({
        limit: z.number().default(50),
      }))
      .query(async ({ ctx, input }) => {
        return getUserMessages(ctx.user.id, input.limit);
      }),

    markAsRead: protectedProcedure
      .input(z.object({
        messageId: z.string(),
      }))
      .mutation(async ({ input }) => {
        await markMessageAsRead(input.messageId);
        return { success: true };
      }),
  }),

  // User Profile & Settings
  user: router({
    profile: protectedProcedure.query(async ({ ctx }) => {
      return getUser(ctx.user.id);
    }),

    updateSettings: protectedProcedure
      .input(z.object({
        accentColor: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
        isDarkMode: z.boolean().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await updateUserSettings(ctx.user.id, input);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

