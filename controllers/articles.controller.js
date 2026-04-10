import {db} from "../db.js"

export const getAllArticles = (req, res) => {
    const results = db.prepare("SELECT * FROM articles WHERE 1").all()
    return(res.json(results))
}
export const getAllArticle = (req, res) => {
    const id = req.params.id
    const results = db.prepare("SELECT * FROM articles WHERE id =?").get(id)
   return(res.json(results))
}

export const postAllArticles = (req , res ) => {
  
    const {title , content , author_id} = req.body
      const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(author_id)
      if(!author){
        return res.status(400).json({message:"auteur introuvable"})
      }
    const results = db.prepare("INSERT INTO articles (title , content , author_id)  VALUES(? ,?,?) ").run(title , content , author_id)
    return(res.json({message : "ajout effectuer"}))
}

export const putAllarticles = (req , res )=>{
    const id = req.params.id
    const {title , content , author_id} = req.body
    const results = db.prepare("UPDATE ARTICLES SET title =?, content = ?, author_id = ? WHERE id = ?").run(title , content , author_id ,id) 
    return(res.json({message : "modification faite"}))
}

export const deleteAllarticles = (req , res ) =>{
    const id = req.params.id
     db.prepare("DELETE FROM articles WHERE id =? ").run(id)
    return(res.json("articles Supprimé :"+id))
}
export const getAllenrichie = (req, res) => {
  const results = db.prepare(`
    SELECT articles.title, articles.content, authors.name AS author
    FROM articles
    JOIN authors ON articles.author_id = authors.id
  `).all()

  return res.json(results)
}







