import { Router, Request, Response } from "express";
import { storage } from "../db/storage";
import { z } from "zod";

const router = Router();

// Get all assessments
router.get("/", async (req: Request, res: Response) => {
  try {
    const assessments = await storage.getAssessments();
    res.json(assessments);
  } catch (error) {
    console.error("Error fetching assessments:", error);
    res.status(500).json({ error: "Failed to fetch assessments" });
  }
});

// Get assessment by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const assessment = await storage.getAssessmentById(id);
    
    if (!assessment) {
      return res.status(404).json({ error: "Assessment not found" });
    }
    
    res.json(assessment);
  } catch (error) {
    console.error("Error fetching assessment:", error);
    res.status(500).json({ error: "Failed to fetch assessment" });
  }
});

// Get assessments by framework type
router.get("/framework/:frameworkType", async (req: Request, res: Response) => {
  try {
    const { frameworkType } = req.params;
    const assessments = await storage.getAssessmentsByFramework(frameworkType);
    res.json(assessments);
  } catch (error) {
    console.error("Error fetching assessments by framework:", error);
    res.status(500).json({ error: "Failed to fetch assessments" });
  }
});

// Create new assessment
const createAssessmentSchema = z.object({
  organizationName: z.string().min(1),
  frameworkType: z.string().min(1),
  overallScore: z.number().optional(),
  assessmentData: z.record(z.any()).optional(),
  status: z.enum(["in_progress", "completed"]).optional(),
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const validatedData = createAssessmentSchema.parse(req.body);
    const assessment = await storage.createAssessment(validatedData);
    res.status(201).json(assessment);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    console.error("Error creating assessment:", error);
    res.status(500).json({ error: "Failed to create assessment" });
  }
});

// Update assessment
const updateAssessmentSchema = z.object({
  organizationName: z.string().min(1).optional(),
  frameworkType: z.string().min(1).optional(),
  overallScore: z.number().optional(),
  assessmentData: z.record(z.any()).optional(),
  status: z.enum(["in_progress", "completed"]).optional(),
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const validatedData = updateAssessmentSchema.parse(req.body);
    const assessment = await storage.updateAssessment(id, validatedData);
    
    if (!assessment) {
      return res.status(404).json({ error: "Assessment not found" });
    }
    
    res.json(assessment);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    console.error("Error updating assessment:", error);
    res.status(500).json({ error: "Failed to update assessment" });
  }
});

export default router;
