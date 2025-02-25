import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Since we're just redirecting, we only need a basic schema for logging redirects
export const redirects = pgTable("redirects", {
  id: serial("id").primaryKey(),
  targetUrl: text("target_url").notNull(),
  timestamp: text("timestamp").notNull(),
});

export const insertRedirectSchema = createInsertSchema(redirects);

export type InsertRedirect = z.infer<typeof insertRedirectSchema>;
export type Redirect = typeof redirects.$inferSelect;
