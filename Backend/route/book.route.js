import express from "express"
import {getBooks, seedBooks} from "../controller/book.controller.js"

const router  = express.Router()

router.get("/", getBooks)
router.post("/seed", seedBooks)

export default router