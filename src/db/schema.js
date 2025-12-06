import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";

export const favoritesTable = pgTable("favorites", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  recipeId: integer("recipe_id").notNull(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  cookTime: text("cook_time").notNull(),
  servings: text("servings").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
