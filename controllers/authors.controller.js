import {db} from "../db.js"


export const getAllAuthors = (req, res) => {
    const results = db.prepare("SELECT * FROM authors WHERE 1").all()
    return(res.json(results))
}

export const postAllAuthors = (req , res ) => {
    const {name} = req.body
    const results = db.prepare("INSERT INTO authors (name)  VALUES(?) ").run(name)
    return(res.json({message : "auteur ajoute"}))
}