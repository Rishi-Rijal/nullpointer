import { } from "drizzle-orm";
import { pgTable, integer, uuid, varchar, pgEnum, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./user.schema.js";
import { relations } from "drizzle-orm"

export const problem_difficuilty_enum = pgEnum("problem_difficuilty", ["easy", "moderate", "hard"]);

export const problems = pgTable("problems", {
    id: integer("id")
        .primaryKey()
        .generatedAlwaysAsIdentity({ startWith: 1 }),

    author: uuid("author")
        .references(() => users.id).notNull(),

    title: varchar("title")
        .notNull(),

    difficuilty: problem_difficuilty_enum()
        .notNull(),

    constraints: text("constraints")
        .array()
        .notNull()
        .default([]),

    createdAt: timestamp()
        .defaultNow()
        .notNull(),

    deletedAt: timestamp()
})

export const problmesRelations = relations(problems, ({one, many})=>({
    //TODO: after all table schemas
}))
