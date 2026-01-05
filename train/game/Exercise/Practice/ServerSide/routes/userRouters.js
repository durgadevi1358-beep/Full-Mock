import express from "express";
import {
  login,
  register,
  signOut,
  sendVerificationCode,
  verifyVerificationCode,
  changePassword,
  sendForgotPasswordCode,
  verifyForgotPasswordCode,
} from "../controllers/userControllers.js";
import identifier from "../middlewares/jwtVerification.js";
const router = express.Router();

router.post("/create", register);
router.post("/login", login);
router.post("/logout", identifier, signOut);
router.patch("/sendverifyCode", identifier, sendVerificationCode);
router.patch("/verifyVerificationCode", identifier, verifyVerificationCode);
router.patch("/changePassword", identifier, changePassword);
router.patch("/sendforgotpasscode", identifier, sendForgotPasswordCode);
router.patch("/verifyForgotPasswordCode", identifier, verifyForgotPasswordCode);

export default router;
