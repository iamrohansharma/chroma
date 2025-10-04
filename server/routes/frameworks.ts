import { Router, Request, Response } from "express";
import { storage } from "../db/storage";

const router = Router();

// Get all frameworks
router.get("/", async (req: Request, res: Response) => {
  try {
    const frameworks = await storage.getFrameworks();
    res.json(frameworks);
  } catch (error) {
    console.error("Error fetching frameworks:", error);
    res.status(500).json({ error: "Failed to fetch frameworks" });
  }
});

// Get framework by name
router.get("/:name", async (req: Request, res: Response) => {
  try {
    const { name } = req.params;
    const framework = await storage.getFrameworkByName(name);
    
    if (!framework) {
      return res.status(404).json({ error: "Framework not found" });
    }
    
    res.json(framework);
  } catch (error) {
    console.error("Error fetching framework:", error);
    res.status(500).json({ error: "Failed to fetch framework" });
  }
});

export default router;
