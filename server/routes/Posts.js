const express = require('express');
const router = express.Router();

//To get the data from models where the table was saved
const { Posts, Likes } = require('../models');

router.get('/', async (req, res) => {
    
    //like select all in query tp get all the data
    const listOfPosts = await Posts.findAll({ include : [Likes]})
    res.json(listOfPosts)

});

router.get("/byId/:id", async (req,res) => {
    const id = req.params.id
    // get by the primary Key
    const post = await Posts.findByPk(id)
    res.json(post)
})

router.post('/', async (req, res) => {

    // get the data been throw
    const post = req.body
    await Posts.create(post); //call sequelize function

    res.json(post)
});

module.exports = router;