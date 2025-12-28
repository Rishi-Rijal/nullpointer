import { relations } from "drizzle-orm";
import { decimal, integer, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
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
});


export const submissionsRelations = relations(submissions, ({one})=>({
    //TODO: impliment after schemas are ready!
}))