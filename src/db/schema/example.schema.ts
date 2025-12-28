import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, text, index } from "drizzle-orm/pg-core";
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

},(table)=>[
    index("problem_id_idx").on(table.problemId)
]);

export const examplesRelations = relations(examples, ({one})=>({
    problem: one(problems, {
        fields: [examples.problemId],
        references: [problems.id]
    })
}));