import { createComment, createPost, getAllPosts } from "../Controllers/postController.js";
import { Router } from "express";
const router = Router();

router.get("/", getAllPosts);

router.post("/", createPost);

router.post("posts/:id/comments", createComment);

export default router;