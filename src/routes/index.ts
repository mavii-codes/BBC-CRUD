import { Router } from "express";
import authRoutes from "@/routes/auth.routes";
import noteRoutes from "@/routes/note.routes";
import knowledgeBaseRoutes from "@/routes/knowledgebase.routes";
import aiRoutes from "@/routes/ai.routes";

const router = Router();

// Auth Endpoints
router.use("/auth", authRoutes);

// Note Endpoints (User-linked CRUD)
router.use("/notes", noteRoutes);

// Knowledge Base Endpoints
router.use("/knowledgebase", knowledgeBaseRoutes);

// AI Endpoints
router.use("/ai", aiRoutes);

export default router;