import { pgTable, pgEnum, uuid, varchar, text, boolean, integer, timestamp } from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"
export const user_role_enum = pgEnum("user_role", ["admin", "moderator", "user"]);

export const users = pgTable("users", {
    id: uuid("id")
        .defaultRandom()
        .primaryKey(),

    username: varchar("username")
        .notNull(),

    email: varchar("email")
        .unique()
        .notNull(),

    role: user_role_enum("role")
        .default("user"),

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
});

export const usersRelations = relations(users, ({many})=>({
    // will define later after other schemas
}))

