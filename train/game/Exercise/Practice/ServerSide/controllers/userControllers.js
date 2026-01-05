import validator from "validator";
import USER from "../models/userSchema.js";
import jwt from "jsonwebtoken";

import transport from "../middlewares/nodemailer.js";

import {
  hmacProcess,
  dohashvalue,
  dohashvalidation,
} from "../utils/hashing.js";


const createToken = (userId,email,verified) => {
  return jwt.sign({ userId,email,verified }, process.env.JWT_SECRET);
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      res
        .status(400)
        .json({ success: false, message: "All details should be must" });
    }

    if (!validator.isEmail(email)) {
      res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }
    if (password.length < 7) {
      res.status(402).json({
        success: false,
        message: "Password length should be greater than 8 characters",
      });
    }

    const existUser = await USER.findOne({ email });

    if (existUser) {
      res.status(400).json({ success: false, message: "User Already exist" });
    }

    const hashedPassword = await dohashvalue(password, 10);

    const newUser = new USER({ name, email, password: hashedPassword });

    let user = await newUser.save();

    user.password = undefined;

    return res.status(200).json({
      success: true,
      message: "Your account created successfully",
      user,
    });
  } catch (error) {
    console.log(error.message);
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All details should be must" });
    }

    if (!validator.isEmail(email)) {
      return res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }
    if (password.length < 8) {
      return res.status(402).json({
        success: false,
        message: "Password length should be greater than 8 characters",
      });
    }
    const existUser = await USER.findOne({ email }).select("+password");

    console.log(existUser);

    if (!existUser) {
      return res
        .status(400)
        .json({ success: false, message: "User does not exist" });
    }

    const isMatch = await dohashvalidation(password, existUser.password);

    if (!isMatch) {
      return res
        .status(402)
        .json({ success: false, message: "Password is not match" });
    }

    const token = createToken(existUser._id,existUser.verified,existUser.email);

    res
      .cookie("Authorization", "Bearer" + token, {
        expires: new Date(Date.now() + 8 * 3600000),
        httpOnly: process.env.NODE_ENV === "production",
        secure: process.env.NODE_ENV === "production",
      })
      .json({ success: true, token, message: "logged in successfully" });
  } catch (error) {
    console.log(error.message);
  }
};

export const signOut = async (req, res) => {
  return res
    .clearCookie("Authorization")
    .status(200)
    .json({ success: true, message: "logged out successfully" });
};

export const sendVerificationCode = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res
        .status(401)
        .json({ success: false, message: "email does not found" });
    }

    if (!validator.isEmail(email)) {
      return res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }
    const existUser = await USER.findOne({ email });

    if (!existUser) {
      return res
        .status(401)
        .json({ success: false, message: "User does not exist" });
    }

    if (existUser.verified) {
      return res
        .status(401)
        .json({ success: false, message: "User already verified" });
    }
    const code = Math.floor(Math.random() * 100000).toString();

    const info = await transport.sendMail({
      from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
      to: existUser.email,
      subject: "verification code",
      html: "<h1>" + code + "</h1>",
    });

    if (info.accepted[0] === existUser.email) {
      const hashedCodeValue = hmacProcess(
        code,
        process.env.HMAC_VERIFICATION_CODE_SECRET
      );
      existUser.verificationCode = hashedCodeValue;
      existUser.verificationCodeValidation = Date.now();
      await existUser.save();
      return res.status(200).json({ success: true, message: "Code sent!" });
    }

    return res
      .status(402)
      .json({ success: false, message: "Code sent failed!" });
  } catch (error) {
    console.log(error);
  }
};

export const verifyVerificationCode = async (req, res) => {
  const { email, providedcode } = req.body;

  try {
    if (!email || !providedcode) {
      return res
        .status(401)
        .json({ success: false, message: "Details not found" });
    }

    if (!validator.isEmail(email)) {
      return res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }

    const code = providedcode.toString();
    const existingUser = await USER.findOne({ email }).select(
      "+verificationCode +verificationCodeValidation"
    );

    if (!existingUser) {
      return res
        .status(401)
        .json({ success: false, message: "User does not exists" });
    }

    if (existingUser.verified) {
      return res
        .status(401)
        .json({ success: false, message: "You are already verified!" });
    }
  
    if (
      !existingUser.verificationCode ||
      !existingUser.verificationCodeValidation
    ) {
      return res
        .status(401)
        .json({ success: false, message: "something is wrong with the code!" });
    }

    if (Date.now() - existingUser.verificationCodeValidation > 5 * 60 * 1000) {
      return res
        .status(401)
        .json({ success: false, message: "The code has been expired!" });
    }

    const hashedCodeValue = hmacProcess(
      code,
      process.env.HMAC_VERIFICATION_CODE_SECRET
    );

    if (hashedCodeValue === existingUser.verificationCode) {
      existingUser.verified = true;
      existingUser.verificationCode = undefined;
      existingUser.verificationCodeValidation = undefined;
      await existingUser.save();
      return res.status(200).json({
        success: true,
        message: "Your account has been verified successfully!",
      });
    }
    res.status(401).json({ success: false, message: "you are not verified!" });
  } catch (error) {
    console.log(error.message);
  }
};

export const changePassword = async (req, res) => {
  const { userId,verified} = req.user;
  const { oldPassword, newPassword } = req.body;

  try {
    if (!oldPassword || !newPassword) {
      res
        .status(400)
        .json({ success: false, message: "All details should be must" });
    }

    if (oldPassword.length < 7 || newPassword.length < 7 ) {
      res.status(402).json({
        success: false,
        message: "Password length should be greater than 8 characters",
      });
    }
    
    const existUser = await USER.findOne({ _id:userId}).select(" + password");
    
    if (!existUser) {
      return res
        .status(400)
        .json({ success: false, message: "User does not exist" });
    }

    const isMatch = await dohashvalidation(oldPassword, existUser.password);

    if (!isMatch) {
      return res
        .status(402)
        .json({ success: false, message: "Password is not match" });
    }

    const hashedPassword = await dohashvalue(newPassword, 10);

    existUser.password=hashedPassword;
    await existUser.save();
    return res
      .status(202)
      .json({ success: true, message: "Password successfully changed" });
  } catch (error) {
    console.log(error.message);
  }
};

export const sendForgotPasswordCode = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res
        .status(401)
        .json({ success: false, message: "email does not found" });
    }

    if (!validator.isEmail(email)) {
      return res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }
    const existUser = await USER.findOne({ email });

    if (!existUser) {
      return res
        .status(401)
        .json({ success: false, message: "User does not exist" });
    }

    const code = Math.floor(Math.random() * 100000).toString();

    const info = await transport.sendMail({
      from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
      to: existUser.email,
      subject: "forgot password code",
      html: "<h1>" + code + "</h1>",
    });

    if (info.accepted[0] === existUser.email) {
      const hashedCodeValue = hmacProcess(
        code,
        process.env.HMAC_VERIFICATION_CODE_SECRET
      );
      existUser.forgotPassCode = hashedCodeValue;
      existUser.forgotPassCodeValidation = Date.now();
      await existUser.save();
      return res.status(200).json({ success: true, message: "Code sent!" });
    }

    return res
      .status(402)
      .json({ success: false, message: "Code sent failed!" });
  } catch (error) {
    console.log(error);
  }
};

export const verifyForgotPasswordCode = async (req, res) => {
  const { email, providedcode, newPassword } = req.body;

  try {
    if (!email || !providedcode || !newPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Details not found" });
    }

    if (!validator.isEmail(email)) {
      return res
        .status(401)
        .json({ success: false, message: "Please enter a valid email" });
    }

    const code = providedcode.toString();
    const existingUser = await USER.findOne({ email }).select(
      "+forgotPassCode +forgotPassCodeValidation"
    );

    if (!existingUser) {
      return res
        .status(401)
        .json({ success: false, message: "User does not exists" });
    }
    

    if (
      !existingUser.forgotPassCode ||
      !existingUser.forgotPassCodeValidation
    ) {
      return res
        .status(401)
        .json({ success: false, message: "something is wrong with the code!" });
    }

    if (Date.now() - existingUser.forgotPassCodeValidation > 5 * 60 * 1000) {
      return res
        .status(401)
        .json({ success: false, message: "The code has been expired!" });
    }

    const hashedCodeValue = hmacProcess(
      code,
      process.env.HMAC_VERIFICATION_CODE_SECRET
    );

    if (hashedCodeValue === existingUser.forgotPassCode) {
   const hashedPassword = await dohashvalue(newPassword, 10);
   existingUser.password=hashedPassword
      existingUser.forgotPassCode = undefined;
      existingUser.forgotPassCodeValidation = undefined;
      await existingUser.save();
      return res.status(200).json({
        success: true,
        message: "Your password updated!",
      });
    }
    res.status(401).json({ success: false, message: "you are not verified!" });
  } catch (error) {
    console.log(error.message);
  }
};





