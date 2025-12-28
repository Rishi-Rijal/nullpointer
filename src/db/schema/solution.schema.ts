import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, text, index } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";
import { users } from "./user.schema.js";


export const solutions = pgTable("solutions", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),

    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),

    solution: text("solution")
        .notNull()

},(table)=>[
    index("problem_idx").on(table.problemId),
    index("user_idx").on(table.userId)
]);


export const solutionsRelations = relations(solutions, ({one})=>({
    author: one(users, {
        fields: [solutions.userId],
        references: [users.id]
    }),

    problem: one(problems, {
        fields: [solutions.problemId],
        references: [problems.id]
    })
}));