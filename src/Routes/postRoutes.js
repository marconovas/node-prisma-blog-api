import { createPost, getAllPosts } from "../Controllers/postController";
import { Router } from "express";
const router = Router();

router.get("/", getAllPosts);

router.post("/", createPost);

router.post("posts/:id/comments");

export default router;