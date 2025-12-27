import { relations } from "drizzle-orm";
import { integer, pgTable, text, uuid, boolean } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";

export const testCases = pgTable("test_cases", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),

    input: text("input")
        .notNull(),

    expectedOutput: text("expected_output")
        .notNull(),

    isSample: boolean("is_sample")
        .default(false)
});

export const testCasesRelations = relations(testCases, ({one})=>({
    //TODO: will impliment after all the schemas are ready!
}))


