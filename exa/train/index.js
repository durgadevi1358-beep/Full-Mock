import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import dotenv from "dotenv";

const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded());
import route from "./routes/userRoutes.js";

const port = process.env.PORT || 7000;


const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("DB Connected Successfully");
  });

  await mongoose.connect(`${process.env.MONGO_URI}`);
};

connectDB();

app.get("/", async (req, res) => {
  try {
    // res.send("hello world")
    res.json("hi, good night");
  } catch (error) {
    res.status(500).json("something went wrong");
    console.log(error.message);
  }
});


app.use("/api", route);

app.listen(port, () => {
  console.log("Server is running on :", port);
});
