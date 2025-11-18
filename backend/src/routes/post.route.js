import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import postController from "../controllers/postController.js";

const router = express.Router();

router.post("/post/new-post",authMiddleware,postController.createNewPost);


export default router