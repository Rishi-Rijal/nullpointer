import { relations } from "drizzle-orm";
import { decimal, index, integer, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";
import { users } from "./user.schema.js";
import { language_options_enum } from "./codetempelates.schema.js";

export const submissions = pgTable("submissions", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),

    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),

    status: varchar("status", { length: 50 })
        .notNull(),

    language: language_options_enum("language")
        .notNull()
        .default("C++"),

    runtime: decimal("runtime"),

    memory: decimal("memory")

},(table)=>[
    index("problem_id_idx").on(table.problemId),
    index("user_id_idx").on(table.userId)
]);


export const submissionsRelations = relations(submissions, ({one})=>({
    author: one(users, {
        fields: [submissions.userId],
        references: [users.id]
    }),

    problem: one(problems, {
        fields: [submissions.problemId],
        references: [problems.id]
    })
}));