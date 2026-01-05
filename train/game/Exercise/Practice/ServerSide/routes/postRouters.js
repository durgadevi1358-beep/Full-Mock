
import express from "express"
import { allPosts,createPost,getPost,updatePost,deletePost } from "../controllers/postControllers.js"
import identifier from "../middlewares/jwtVerification.js"

const postRouter=express.Router()

postRouter.get("/allPosts" ,allPosts)
postRouter.post("/createPost",identifier,createPost)
postRouter.get("/post",getPost)
postRouter.put("/updatePost",identifier,updatePost)

postRouter.delete("/deletePost",identifier,deletePost)

export default postRouter




