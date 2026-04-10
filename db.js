import Database from "better-sqlite3";
 export const db = new Database("./database.db")



 /*db.prepare(`
    CREATE TABLE IF NOT EXISTS authors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT

    )
  `).run()


  db.prepare("INSERT INTO authors (name) VALUES (?)").run("mes auteurs"); 


 const authorsRequest = db.prepare('select  *  FROM authors').all() 

 console.table(authorsRequest)


 db.prepare(`
    CREATE TABLE IF NOT EXISTS  articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT,
      author_id INTEGER
    )
  `).run()

  db.prepare("INSERT INTO articles (title , content , author_id) VALUES (? , ? ,? )").run("mon titre" , "mon content" , 1); 


 const articlesRequest = db.prepare('select  *  FROM articles').all()  

 console.table(articlesRequest)*/