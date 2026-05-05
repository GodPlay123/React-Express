const express = require('express');
const router = express.Router();
const { validateToken } = require('../middlewares/AuthMiddlewares')

//To get the data from models where the table was saved
const { Comments } = require('../models');

router.get("/:postId", async (req,res) => {
    const postId = req.params.postId
    // Like query that select all PostID == postId
    const comments = await Comments.findAll({where : { PostId : postId } })
    res.json(comments)
})

// insert the validateToken so the AuthMiddleware can check it if valid
router.post('/', validateToken, async (req, res) => {
    // need data commentBody and PostId
    const comment = req.body

    // this data username is from the middle ware token AuthMiddlewares.js
    const username = req.user.username
    // we will add username for the comment since we need commentBody and username
    comment.username = username

    await Comments.create(comment)//call sequelize function
    res.json(comment)
})
    
// the path was commentId as the comment we need to delete
router.delete('/:commentId', validateToken, async ( req, res) => {
    const commentId = req.params.commentId
    Comments.destroy({where : {
        id : commentId
    }})

    res.json("DELETED SUCCESSFULLY")
})


module.exports = router;