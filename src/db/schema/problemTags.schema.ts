import { relations } from "drizzle-orm";
import { pgTable, integer } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";
import { tags } from "./tag.schema.js"

export const problemTags = pgTable("problem_tags", {
    problemId: integer("problem_id")
    .notNull()
    .references(()=>problems.id),

    tagId: integer("tag_id")
    .notNull()
    .references(()=>tags.id)
});

export const problemTagsRelations = relations(problemTags, ({one})=>({
    //TODO: add relations after all the schemas are ready
}))