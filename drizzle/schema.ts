import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, index } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** User ID (username) for login */
  userId: varchar("userId", { length: 64 }).notNull().unique(),
  /** Hashed password for authentication */
  password: text("password"),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).unique(),
  /** Nickname */
  nickname: varchar("nickname", { length: 128 }),
  /** Full name */
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  /** Bank name */
  bank: varchar("bank", { length: 64 }),
  /** Bank account number */
  account: varchar("account", { length: 64 }),
  /** Exchange password (hashed) */
  exchangePw: text("exchangePw"),
  /** Phone number */
  phone: varchar("phone", { length: 20 }),
  /** Recent site used */
  recentSite: text("recentSite"),
  /** User status: pending, approved, rejected, blacklist */
  status: mysqlEnum("status", ["pending", "approved", "rejected", "blacklist"]).default("pending").notNull(),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn"),
}, (table) => ({
  userIdIdx: index("userId_idx").on(table.userId),
  statusIdx: index("status_idx").on(table.status),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

