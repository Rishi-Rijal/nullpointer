import { relations } from "drizzle-orm";
import { index, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./user.schema.js";
import { collectionProblems } from "./collectionProblems.schema.js";

export const collections = pgTable("collections", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),

    name: varchar("name")
        .notNull()

},(table)=>[
    index("user_id_idx").on(table.userId)
]);

export const collectionsRelations = relations(collections, ({one, many})=>({
    problems: many(collectionProblems),

    owner: one(users, {
        fields: [collections.userId],
        references: [users.id]
    })
}))