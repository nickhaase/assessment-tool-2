import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  level: text("level").notNull(),
  description: text("description"),
  isaLevel: integer("isa_level"),
});

export const vendors = pgTable("vendors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  categoryId: varchar("category_id").references(() => categories.id),
  description: text("description"),
  isLegacy: boolean("is_legacy").default(false),
  integrationEffort: text("integration_effort"),
});

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mode: text("mode").notNull(),
  selectedVendors: jsonb("selected_vendors").notNull().$type<string[]>(),
  selectedCategories: jsonb("selected_categories").notNull().$type<string[]>(),
  culturalMaturity: text("cultural_maturity"),
  gaps: jsonb("gaps").$type<Array<{
    type: string;
    severity: string;
    title: string;
    description: string;
    recommendations: Array<{
      vendor: string;
      type: string;
      notes: string;
    }>;
  }>>(),
  aiRecommendations: text("ai_recommendations"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  vendors: many(vendors),
}));

export const vendorsRelations = relations(vendors, ({ one }) => ({
  category: one(categories, {
    fields: [vendors.categoryId],
    references: [categories.id],
  }),
}));

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertVendorSchema = createInsertSchema(vendors).omit({
  id: true,
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = z.infer<typeof insertVendorSchema>;
export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

export type Gap = {
  type: string;
  severity: string;
  title: string;
  description: string;
  recommendations: Array<{
    vendor: string;
    type: string;
    notes: string;
  }>;
};
