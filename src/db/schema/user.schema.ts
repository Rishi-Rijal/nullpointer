import { pgTable, pgEnum, uuid, varchar, text, boolean, integer, timestamp, index } from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"
import { solutions } from "./solution.schema.js";
import { collections } from "./collection.schema.js";
import { problems } from "./problem.schema.js";
import { submissions } from "./submission.schema.js";
export const user_role_enum = pgEnum("user_role", ["admin", "moderator", "user"]);

export const users = pgTable("users", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    username: varchar("username", {length:20})
        .unique()
        .notNull(),

    email: varchar("email", {length:100})
        .unique()
        .notNull(),

    role: user_role_enum("role")
        .default("user")
        .notNull(),

    avatarUrl: text("avatar_url"),

    bio: text("bio"),

    refreshToken: text("refresh_token"),

    isGoogleUser: boolean("is_google_user")
        .default(false),

    isGithubUser: boolean("is_github_user")
        .default(false),

    points: integer("points")
        .default(0),

    streak: integer("streak")
        .default(0),

    lastLoginAt: timestamp("last_login_at")
        .defaultNow()
        .notNull(),

    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),

    modifiedAt: timestamp("modified_at")
        .defaultNow()
        .notNull()
        .$onUpdate(() => new Date()),

    deletedAt: timestamp("deleted_at")
}, (table)=>[
    index("email_idx").on(table.email),
    index("username_idx").on(table.username),
    index("deleted_at_idx").on(table.deletedAt)
]
);

export const usersRelations = relations(users, ({many})=>({
    createdSolutions : many(solutions),

    ownedCollections : many(collections),

    postedProblems : many(problems),

    problemSubmissions: many(submissions)
}));

