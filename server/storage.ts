import { categories, vendors, assessments, type Category, type Vendor, type Assessment, type InsertCategory, type InsertVendor, type InsertAssessment } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAllCategories(): Promise<Category[]>;
  getAllVendors(): Promise<Vendor[]>;
  getVendorsByCategory(categoryId: string): Promise<Vendor[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getAssessment(id: string): Promise<Assessment | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getAllCategories(): Promise<Category[]> {
    return db.select().from(categories);
  }

  async getAllVendors(): Promise<Vendor[]> {
    return db.select().from(vendors);
  }

  async getVendorsByCategory(categoryId: string): Promise<Vendor[]> {
    return db.select().from(vendors).where(eq(vendors.categoryId, categoryId));
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  async createVendor(insertVendor: InsertVendor): Promise<Vendor> {
    const [vendor] = await db
      .insert(vendors)
      .values(insertVendor)
      .returning();
    return vendor;
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const [assessment] = await db
      .insert(assessments)
      .values(insertAssessment)
      .returning();
    return assessment;
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    const [assessment] = await db.select().from(assessments).where(eq(assessments.id, id));
    return assessment || undefined;
  }
}

export const storage = new DatabaseStorage();
