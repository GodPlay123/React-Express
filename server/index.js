const express = require('express');
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

const db = require('./models')

//Routers
const postRouter = require('./routes/Posts')
app.use("/posts", postRouter)

const commentRouter = require('./routes/Comments')
app.use("/comments", commentRouter)

const usersRouter = require('./routes/Users')
app.use("/auth", usersRouter)

const likesRouter = require('./routes/Likes')
app.use("/likes", likesRouter)


app.listen(3001, () => { 
    console.log('server running on port 3001');
});

db.sequelize.sync()
    .then(() => {
        //3001 is a port you can use and four digits you want
        app.listen(3001, () => { 
            console.log('server running on port 3001')
        })
    }).catch((err) =>{
        console.error("DB ERROR :", err)
    })
