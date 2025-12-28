import { relations } from "drizzle-orm"
import { pgTable, integer, varchar, index } from "drizzle-orm/pg-core";
import { problemTags } from "./problemTags.schema.js";


export const tags = pgTable("tags", {
    id: integer("id")
        .generatedAlwaysAsIdentity({ startWith: 10 })
        .primaryKey(),

    name: varchar("name", { length: 100 })
        .notNull()

}, (table) => [
    index("name_idx").on(table.name)
]);

export const tagsRelations = relations(tags, ({ many }) => ({
    problems: many(problemTags)
}));