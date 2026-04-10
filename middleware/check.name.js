//rendre le champs name obligatoire//
export const checkName = ( req , res , next ) =>{
     if(!req.body.name) {
        return res.status(400).json({ message: "Le champ name est obligatoire"})
    }
    next()
}
export const checkTitle = (req , res , next ) =>{
     if(!req.body.title) {
        return res.status(400).json({ message: "Le champ title est obligatoire"})
    }
    next()
}
export const checkContent = (req , res , next ) =>{
     if(!req.body.content) {
        return res.status(400).json({ message: "Le champ content est obligatoire"})
    }
    next()
}

export const checkAuthor_id = (req , res , next ) =>{
     if(!req.body.author_id) {
        return res.status(400).json({ message: "Le champ author_id est obligatoire"})
    }
    next()
}