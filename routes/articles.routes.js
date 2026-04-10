import express  from "express"
import {  getAllenrichie, getAllArticle,getAllArticles, postAllArticles, putAllarticles, deleteAllarticles } from "../controllers/articles.controller.js"
import { checkTitle,checkContent,checkAuthor_id } from "../middleware/check.name.js";
const router = express.Router()
router.get("/",getAllArticles)
router.get("/enrichie", getAllenrichie)
router.get("/:id", getAllArticle)
router.post("/", checkTitle,checkContent,checkAuthor_id, postAllArticles)
router.put("/:id", putAllarticles)
router.delete("/:id", deleteAllarticles)




export default router