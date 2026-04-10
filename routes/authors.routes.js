import express from "express";
import { postAllAuthors, getAllAuthors } from "../controllers/authors.controller.js";
import { checkName } from "../middleware/check.name.js";
const router = express.Router()

router.get("/", getAllAuthors)
router.post("/",checkName ,postAllAuthors )

















export default router