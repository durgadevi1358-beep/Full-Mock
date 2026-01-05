import express from "express";
import { login, register, sendVerificationCode, signOut, verifyVerificationCode } from "../controllers/userControllers.js";
import authMiddleWare from "../middleware/authUser.js";
const router=express.Router();


router.post("/register",register)

router.post("/login",login)
router.post("/signout",authMiddleWare,signOut)
router.post("/sendverifycode",authMiddleWare,sendVerificationCode)
router.post("/verifycodevalidate",authMiddleWare,verifyVerificationCode)

export default router










