const { verify } = require('jsonwebtoken')
// get the data from req, send back using res, next function we call to make forward
// every request comments from the comments will be go here for valdiation and when the username validate the next will be execute
const validateToken = (req, res, next) => {
    // get the data from the front end
    const accessToken = req.header("accessToken");

    // check if the user want to make a comment without login
    if(!accessToken) return res.json({error : "User not logged in!"})
    
    try{
        // validToken is the username and passowrd that we covert to token
        const validToken = verify(accessToken, "importantsecret")// here where you will use the secret text you input upon throwing acess token from the Users.js

        // we need to pass the username and password
        req.user = validToken

        if(validToken) {
            return next();
        }
    }catch(err){
        return res.json({error : err})
    }
}

module.exports = { validateToken} //dont forget to export so we can use it in every form