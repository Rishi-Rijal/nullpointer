import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, index } from "drizzle-orm/pg-core";
import { collections } from "./collection.schema.js";
import { problems } from "./problem.schema.js";


export const collectionProblems = pgTable("collection_problems", {
    collectionId: uuid("collection_id")
        .notNull()
        .references(() => collections.id),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),
        
}, (table)=>[
    index("collection_idx_idx").on(table.collectionId),
    index("problem_id_idx").on(table.problemId)
]);

export const collectionProblemsRelations = relations(collectionProblems, ({ one }) => ({
    collection: one(collections, {
        fields: [collectionProblems.collectionId],
        references: [collections.id]
    }),

    problem: one(problems, {
        fields: [collectionProblems.problemId],
        references: [problems.id]
    })
}));