import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js"
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded());

const port = process.env.PORT || 5000;

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("DB Connected");
  });
  await mongoose.connect(`${process.env.MONGO_URI}`);
};

connectDB();

app.get("/", (req, res) => {
  res.json("welcome");
});

app.use("/auth", userRoutes);

app.listen(port, () => {
  console.log("server is running on :", port);
});







