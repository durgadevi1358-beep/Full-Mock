import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import ProductRoutes from "./routes/productRoute.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
const port = process.env.PORT || 8000;

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("DB is Connected");
  });
  await mongoose.connect(`${process.env.MONGO_URI}`);
};

connectDB();

app.use("/api", ProductRoutes);

app.listen(port, () => {
  console.log("server is connected : ", port);
});






