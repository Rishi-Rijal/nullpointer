import { relations } from "drizzle-orm";
import { pgTable, integer, index } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";
import { tags } from "./tag.schema.js"

export const problemTags = pgTable("problem_tags", {
    problemId: integer("problem_id")
    .notNull()
    .references(()=>problems.id),

    tagId: integer("tag_id")
    .notNull()
    .references(()=>tags.id)

}, (table)=>[
    index("problem_id_idx").on(table.problemId),
    index("tag_id_idx").on(table.tagId)
]);

export const problemTagsRelations = relations(problemTags, ({one})=>({
    problem: one(problems, {
        fields: [problemTags.problemId],
        references: [problems.id]
    }),

    tag: one(tags, {
        fields: [problemTags.tagId],
        references: [tags.id]
    })
}));