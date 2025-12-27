import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, text } from "drizzle-orm/pg-core";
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
});


export const solutionsRelations = relations(solutions, ({one})=>({
    
}))