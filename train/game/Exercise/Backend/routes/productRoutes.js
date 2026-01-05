import express from "express"

import { fetchingData } from "../controllers/productcontrollers.js"
const router=express.Router()

router.post("/fetchingData",fetchingData)


export default router
