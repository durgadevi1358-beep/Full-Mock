import express from "express"

const router=express.Router()

import { getProducts,postProducts,updateProducts ,removeProducts} from "../Controllers/productControllers.js"

router.post("/products",postProducts)
router.get("/fetch",getProducts)
router.put("/update/:id",updateProducts)

router.delete("/remove/:id",removeProducts)


export default router











