import express from "express"
import { login,register } from "../controller/userController.js"
const router=express.Router()

router.get("/test",(req,res)=>{
    res.json("testing successfully")
})

router.post("/login",login)
router.post("/register",register)

export default router



