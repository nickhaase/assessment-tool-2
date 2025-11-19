import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeStack } from "./consultant-engine";
import { generateConsultantInsights } from "./openai";
import { generateStrategyDeck } from "./pptx-generator";
import { insertAssessmentSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/vendors", async (req, res) => {
    try {
      const vendors = await storage.getAllVendors();
      res.json(vendors);
    } catch (error) {
      console.error("Error fetching vendors:", error);
      res.status(500).json({ error: "Failed to fetch vendors" });
    }
  });

  app.post("/api/assessments", async (req, res) => {
    try {
      const validatedData = insertAssessmentSchema.parse(req.body);
      
      const categories = await storage.getAllCategories();
      const vendors = await storage.getAllVendors();

      const gaps = analyzeStack({
        selectedCategories: validatedData.selectedCategories as string[],
        selectedVendors: validatedData.selectedVendors as string[],
        culturalMaturity: validatedData.culturalMaturity || "",
        categoryData: categories,
        vendorData: vendors,
      });

      const aiRecommendations = await generateConsultantInsights({
        gaps,
        maturity: validatedData.culturalMaturity || "",
        categories: categories
          .filter(c => (validatedData.selectedCategories as string[]).includes(c.id))
          .map(c => c.name),
      });

      const assessment = await storage.createAssessment({
        ...validatedData,
        gaps,
        aiRecommendations,
      });

      res.json(assessment);
    } catch (error: any) {
      console.error("Error creating assessment:", error);
      res.status(400).json({ error: error.message || "Failed to create assessment" });
    }
  });

  app.get("/api/assessments/:id", async (req, res) => {
    try {
      const assessment = await storage.getAssessment(req.params.id);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ error: "Failed to fetch assessment" });
    }
  });

  app.get("/api/assessments/:id/report", async (req, res) => {
    try {
      const assessment = await storage.getAssessment(req.params.id);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }

      const pptxBuffer = await generateStrategyDeck({
        gaps: assessment.gaps || [],
        aiRecommendations: assessment.aiRecommendations || "",
        mode: assessment.mode,
        maturity: assessment.culturalMaturity || "",
      });

      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.presentationml.presentation");
      res.setHeader("Content-Disposition", "attachment; filename=MaintainX-Strategy-Deck.pptx");
      res.send(pptxBuffer);
    } catch (error) {
      console.error("Error generating report:", error);
      res.status(500).json({ error: "Failed to generate report" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
