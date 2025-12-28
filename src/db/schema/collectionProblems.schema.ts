import { relations } from "drizzle-orm";
import { pgTable, uuid, integer } from "drizzle-orm/pg-core";
import { collections } from "./collection.schema.js";
import { problems } from "./problem.schema.js";


export const collectionProblems = pgTable("collection_problems", {
    collectionId: uuid("collection_id")
        .notNull()
        .references(() => collections.id),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),
});

export const collectionProblemsRelations = relations(collectionProblems, ({one})=>({
    //TODO: after all the schemas are ready!
}))