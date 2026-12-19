import { relations } from 'drizzle-orm';
import { doublePrecision, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const communityMessages = pgTable('community_messages', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  authorName: text('author_name').notNull(),
  mood: text('mood').notNull().default('bucin'),
  message: text('message').notNull(),
  likesCount: integer('likes_count').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const savedEstimates = pgTable('saved_estimates', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  currency: text('currency').notNull(),
  amount: doublePrecision('amount').notNull(),
  usdValue: doublePrecision('usd_value').notNull(),
  estimatedBubudu: doublePrecision('estimated_bubudu').notNull(),
  note: text('note').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  messages: many(communityMessages),
  estimates: many(savedEstimates),
}));

export const communityMessagesRelations = relations(communityMessages, ({ one }) => ({
  author: one(users, {
    fields: [communityMessages.userId],
    references: [users.id],
  }),
}));

export const savedEstimatesRelations = relations(savedEstimates, ({ one }) => ({
  owner: one(users, {
    fields: [savedEstimates.userId],
    references: [users.id],
  }),
}));
