import express from "express";
import authController from "../controllers/authController.js";


const router = express.Router();



//User Auth
router.post("/user/register",authController.registerUser);
router.post("/user/login",authController.login);
router.get("/user/logout",authController.logout);

export default router