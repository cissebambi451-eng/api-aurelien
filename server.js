import express from "express"
import authorsRoutes from "./routes/authors.routes.js"
import articlesRoutes from "./routes/articles.routes.js"

const app = express()
app.use(express.json())
app.use("/authors" , authorsRoutes)
app.post("/authors" ,authorsRoutes )




app.use("/articles",articlesRoutes)
app.use("/articles" , articlesRoutes)
app.use("/articles", articlesRoutes)
app.post("/articles" , articlesRoutes)
app.put("/articles" , articlesRoutes)
app.delete("/articles", articlesRoutes)







app.listen(1000, () => {
    console.log("Serveur lancé sur le port 1000")
})