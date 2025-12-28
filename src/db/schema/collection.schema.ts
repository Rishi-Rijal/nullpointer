import { relations } from "drizzle-orm";
import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./user.schema.js";


export const collections = pgTable("collections", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),

    name: varchar("name")
        .notNull()
});

export const collectionsRelations = relations(collections, ({one})=>({
    //TODO: to impliment later after all the schemas are ready!
}))