import { } from "drizzle-orm";
import { pgTable, integer, uuid, varchar, pgEnum, text, timestamp, index } from "drizzle-orm/pg-core";
import { users } from "./user.schema.js";
import { relations } from "drizzle-orm"
import { examples } from "./example.schema.js";
import { codeTempelates } from "./codetempelates.schema.js";
import { solutions } from "./solution.schema.js";
import { submissions } from "./submission.schema.js";
import { collectionProblems } from "./collectionProblems.schema.js";
import { testCases } from "./testcase.schema.js";
import { tags } from "./tag.schema.js";

export const problem_difficuilty_enum = pgEnum("problem_difficuilty", ["easy", "moderate", "hard"]);

export const problems = pgTable("problems", {
    id: integer("id")
        .primaryKey()
        .generatedAlwaysAsIdentity({ startWith: 1 }),

    author: uuid("author")
        .references(() => users.id)
        .notNull(),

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

},(table)=>[
    index("title_idx").on(table.title),
    index("difficuilty_idx").on(table.difficuilty),
    index("author_idx").on(table.author)
])

export const problemsRelations = relations(problems, ({one, many})=>({
    author : one(users,{
        fields: [problems.author],
        references: [users.id]
    }),

    examples : many(examples),

    codeTempelates: many(codeTempelates),

    solutions: many(solutions),

    submissions: many(submissions),

    collections: many(collectionProblems),

    testCases: many(testCases),

    tags: many(tags)
}));
