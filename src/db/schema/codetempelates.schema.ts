import { relations } from "drizzle-orm";
import { pgTable, uuid, integer, pgEnum, text } from "drizzle-orm/pg-core";
import { problems } from "./problem.schema.js";

export const language_options_enum = pgEnum("language_options", ["JavaScript", "Python", "Java", "C++", "C", "Rust", "Go"]);

export const codeTempelates = pgTable("code_tempelates", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    problemId: integer("problem_id")
        .notNull()
        .references(() => problems.id),

    language: language_options_enum("language")
        .notNull()
        .default("C++"),

    code: text("code")
        .notNull()
});

export const codeTemplatesRelations = relations(codeTempelates, ({one})=>({
    //TODO: Will impliment later
}));