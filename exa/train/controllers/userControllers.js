import userSchema from "../models/userModels.js";

import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";

import validator from "validator";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existUser = await userSchema.findOne({ email });
    if (existUser) {
      return res.status(404).json("user already exist");
    }
    if (!validator.isEmail(email)) {
      return res.status(404).json("please enter the valid email");
    }
    if (password.length < 7) {
      return res.status(404).json("please enter the strong password");
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);   
    const newUser = new userSchema({ name, email, password: hashPassword });

    const user = await newUser.save();

    const token = createToken(user._id);

    res.status(200).json("user created :", token);
  } catch (error) {
    res.status(500).json("something went wrong");
    console.log(error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existUser =await userSchema.findOne({ email });
    if (!existUser) {
      return res.status(404).json("user not found");
    }
    const check = await bcrypt.compare(password, existUser.password);

    if (check) {
      const token = createToken(existUser._id);
      return res.status(200).json("user logged in :", token);
    } else {
      return res.status(404).json("please enter the correct password");
    }
  } catch (error) {
    res.status(500).json("something went wrong");
    console.log(error.message);
  }
};

export { login, register };















