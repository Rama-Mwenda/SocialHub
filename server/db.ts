import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  platforms,
  userPlatforms,
  feedItems,
  notifications,
  messages,
  InsertFeedItem,
  InsertNotification,
  InsertMessage,
  InsertUserPlatform
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.id) {
    throw new Error("User ID is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      id: user.id,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role === undefined) {
      if (user.id === ENV.ownerId) {
        user.role = 'admin';
        values.role = 'admin';
        updateSet.role = 'admin';
      }
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUser(id: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserSettings(userId: string, settings: { accentColor?: string; isDarkMode?: boolean }) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update user settings: database not available");
    return;
  }

  const updateSet: Record<string, unknown> = {};
  if (settings.accentColor !== undefined) updateSet.accentColor = settings.accentColor;
  if (settings.isDarkMode !== undefined) updateSet.isDarkMode = settings.isDarkMode;

  if (Object.keys(updateSet).length === 0) return;

  await db.update(users).set(updateSet).where(eq(users.id, userId));
}

/**
 * Platform Management
 */
export async function getAllPlatforms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(platforms);
}

export async function getUserPlatforms(userId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userPlatforms).where(eq(userPlatforms.userId, userId));
}

export async function toggleUserPlatform(userId: string, platformId: string, isActive: boolean) {
  const db = await getDb();
  if (!db) return;

  const existing = await db
    .select()
    .from(userPlatforms)
    .where(and(eq(userPlatforms.userId, userId), eq(userPlatforms.platformId, platformId)))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(userPlatforms)
      .set({ isActive })
      .where(and(eq(userPlatforms.userId, userId), eq(userPlatforms.platformId, platformId)));
  } else {
    const id = `up_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await db.insert(userPlatforms).values({
      id,
      userId,
      platformId,
      isActive,
    } as InsertUserPlatform);
  }
}

/**
 * Feed Management
 */
export async function getUserFeedItems(userId: string, platformId?: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(feedItems.userId, userId)];
  if (platformId) {
    conditions.push(eq(feedItems.platformId, platformId));
  }

  return db
    .select()
    .from(feedItems)
    .where(and(...conditions))
    .orderBy(feedItems.createdAt)
    .limit(limit);
}

export async function createFeedItem(item: InsertFeedItem) {
  const db = await getDb();
  if (!db) return;

  const id = `fi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await db.insert(feedItems).values({
    ...item,
    id,
  });
}

/**
 * Notifications
 */
export async function getUserNotifications(userId: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(notifications.createdAt)
    .limit(limit);
}

export async function markNotificationAsRead(notificationId: string) {
  const db = await getDb();
  if (!db) return;

  await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, notificationId));
}

export async function createNotification(notification: InsertNotification) {
  const db = await getDb();
  if (!db) return;

  const id = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await db.insert(notifications).values({
    ...notification,
    id,
  });
}

/**
 * Messages
 */
export async function getUserMessages(userId: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(messages)
    .where(eq(messages.userId, userId))
    .orderBy(messages.createdAt)
    .limit(limit);
}

export async function markMessageAsRead(messageId: string) {
  const db = await getDb();
  if (!db) return;

  await db.update(messages).set({ isUnread: false }).where(eq(messages.id, messageId));
}

export async function createMessage(message: InsertMessage) {
  const db = await getDb();
  if (!db) return;

  const id = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await db.insert(messages).values({
    ...message,
    id,
  });
}

