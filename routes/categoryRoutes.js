import express from "express"

import { createCategory, getAllCategory } from "../controllers/categoryControllers.js";

const router = express.Router()



router.post("/create",createCategory)
router.get("/getAll",getAllCategory)



export default router

