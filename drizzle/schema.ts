import { mysqlEnum, mysqlTable, text, timestamp, varchar, int, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extended with social media platform management and settings.
 */
export const users = mysqlTable("users", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  accentColor: varchar("accentColor", { length: 7 }).default("#9333ea"), // Purple default
  isDarkMode: boolean("isDarkMode").default(true),
  createdAt: timestamp("createdAt").defaultNow(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * User platform preferences - tracks which platforms are active for each user
 */
export const userPlatforms = mysqlTable("userPlatforms", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  platformId: varchar("platformId", { length: 64 }).notNull(),
  isActive: boolean("isActive").default(false),
  accessToken: text("accessToken"), // For future API integration
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow(),
});

export type UserPlatform = typeof userPlatforms.$inferSelect;
export type InsertUserPlatform = typeof userPlatforms.$inferInsert;

/**
 * Platform definitions (LinkedIn, YouTube, Instagram, etc.)
 */
export const platforms = mysqlTable("platforms", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 50 }).notNull(), // Emoji or icon identifier
  color: varchar("color", { length: 7 }).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Platform = typeof platforms.$inferSelect;
export type InsertPlatform = typeof platforms.$inferInsert;

/**
 * Feed items from various platforms
 */
export const feedItems = mysqlTable("feedItems", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  platformId: varchar("platformId", { length: 64 }).notNull(),
  externalId: varchar("externalId", { length: 255 }).notNull(), // ID from the actual platform
  type: varchar("type", { length: 50 }).notNull(), // 'post', 'video', 'image', etc.
  authorName: varchar("authorName", { length: 255 }).notNull(),
  authorTitle: text("authorTitle"),
  authorAvatar: text("authorAvatar"),
  content: text("content"),
  imageUrl: text("imageUrl"),
  likes: int("likes").default(0),
  comments: int("comments").default(0),
  shares: int("shares").default(0),
  timestamp: varchar("timestamp", { length: 100 }).notNull(), // Relative time like "2h ago"
  externalUrl: text("externalUrl"), // Link to original post
  metadata: json("metadata"), // Platform-specific data
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow(),
});

export type FeedItem = typeof feedItems.$inferSelect;
export type InsertFeedItem = typeof feedItems.$inferInsert;

/**
 * Notifications for user activity
 */
export const notifications = mysqlTable("notifications", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  platformId: varchar("platformId", { length: 64 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'like', 'comment', 'mention', 'subscriber'
  fromUser: varchar("fromUser", { length: 255 }).notNull(),
  action: text("action"),
  content: text("content"),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Direct messages across platforms
 */
export const messages = mysqlTable("messages", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  platformId: varchar("platformId", { length: 64 }).notNull(),
  senderName: varchar("senderName", { length: 255 }).notNull(),
  senderAvatar: text("senderAvatar"),
  preview: text("preview"),
  isUnread: boolean("isUnread").default(true),
  externalId: varchar("externalId", { length: 255 }).notNull(), // ID from platform
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

