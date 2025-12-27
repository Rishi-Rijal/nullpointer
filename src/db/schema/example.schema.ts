import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, text } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";


export const examples = pgTable("examples", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),

    input: text()
        .notNull(),

    output: text()
        .notNull(),

    explanation: text()
        .array()
        .notNull()
        .default([])
});

export const examplesRelations = relations(examples, ({one})=>({
    //TODO: impliment the relationships after all the shcemas are ready!
}))