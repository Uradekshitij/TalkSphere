import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import postController from "../controllers/postController.js";

const router = express.Router();

router.post("/post/new-post",authMiddleware,postController.createNewPost);
router.get("/post/all-posts", postController.getAllPosts);
router.get("/post/:id", postController.getPostDetails);


export default router