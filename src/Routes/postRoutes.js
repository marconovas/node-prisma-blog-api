import { createComment, createPost, getAllPosts } from "../controllers/postController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js"
import { Router } from "express";
const router = Router();

//------------ VALIDATION ---------------------

router.get("/", authMiddleware, getAllPosts);

router.post("/", authMiddleware, createPost);

router.post("/:id/comments", authMiddleware, createComment);

export default router;