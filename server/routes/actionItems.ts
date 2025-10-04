import { Router, Request, Response } from "express";
import { storage } from "../db/storage";
import { z } from "zod";

const router = Router();

// Get all action items
router.get("/", async (req: Request, res: Response) => {
  try {
    const actionItems = await storage.getActionItems();
    res.json(actionItems);
  } catch (error) {
    console.error("Error fetching action items:", error);
    res.status(500).json({ error: "Failed to fetch action items" });
  }
});

// Get action items by assessment ID
router.get("/assessment/:assessmentId", async (req: Request, res: Response) => {
  try {
    const assessmentId = parseInt(req.params.assessmentId);
    const actionItems = await storage.getActionItemsByAssessment(assessmentId);
    res.json(actionItems);
  } catch (error) {
    console.error("Error fetching action items by assessment:", error);
    res.status(500).json({ error: "Failed to fetch action items" });
  }
});

// Get action items by framework type
router.get("/framework/:frameworkType", async (req: Request, res: Response) => {
  try {
    const { frameworkType } = req.params;
    const actionItems = await storage.getActionItemsByFramework(frameworkType);
    res.json(actionItems);
  } catch (error) {
    console.error("Error fetching action items by framework:", error);
    res.status(500).json({ error: "Failed to fetch action items" });
  }
});

// Create new action item
const createActionItemSchema = z.object({
  assessmentId: z.number().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(["critical", "high", "medium", "low"]),
  status: z.enum(["open", "in_progress", "completed"]).optional(),
  dueDate: z.string().datetime().optional(),
  frameworkType: z.string().min(1),
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const validatedData = createActionItemSchema.parse(req.body);
    const actionItem = await storage.createActionItem({
      ...validatedData,
      dueDate: validatedData.dueDate ? new Date(validatedData.dueDate) : undefined,
    });
    res.status(201).json(actionItem);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    console.error("Error creating action item:", error);
    res.status(500).json({ error: "Failed to create action item" });
  }
});

// Update action item
const updateActionItemSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  priority: z.enum(["critical", "high", "medium", "low"]).optional(),
  status: z.enum(["open", "in_progress", "completed"]).optional(),
  dueDate: z.string().datetime().optional(),
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const validatedData = updateActionItemSchema.parse(req.body);
    const actionItem = await storage.updateActionItem(id, {
      ...validatedData,
      dueDate: validatedData.dueDate ? new Date(validatedData.dueDate) : undefined,
    });
    
    if (!actionItem) {
      return res.status(404).json({ error: "Action item not found" });
    }
    
    res.json(actionItem);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    console.error("Error updating action item:", error);
    res.status(500).json({ error: "Failed to update action item" });
  }
});

export default router;
