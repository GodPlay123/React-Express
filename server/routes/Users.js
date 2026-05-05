const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const { sign } = require('jsonwebtoken')
const { validateToken } = require('../middlewares/AuthMiddlewares')

//To get the data from models where the table was saved
const { Users } = require('../models');

router.post('/', async (req, res) => {
    // we need to grab seperately so we can update the password
    const { username, password } = req.body
    // 10 means how many long take to calculate
    bcrypt.hash(password, 10).then((hash) => {
        Users.create({
            username : username,
            password : hash
        })

        res.json("SUCCESS")
    })
});

router.post('/login', async( req , res ) => {
    const { username, password} = req.body
    // We need to check if the data is exsisting
    const user = await Users.findOne({ where: {username : username}});

    if(!user) res.json({error: "User Doesn't Exist"})

    // check the password if correct
    bcrypt.compare(password, user.password).then((match) => {
        if(!match) res.json({error: "Wrong Username and Password Combination"})
            
        // pass the data you want to be token
        const accessToken = sign({username : user.username, id : user.id}, "importantsecret")//you may use any random word to secure the token
        // if the password and username match pass the token to save in the session storage
        res.json({accessToken, username : username, id : user.id })
    })

    // we need this to avoid bypassing the token so only valid token allowed
router.get('/validate', validateToken, (req, res) => {
    res.json(req.user)
})

})

module.exports = router;