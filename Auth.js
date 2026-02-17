const JWT = require('jsonwebtoken')
require('dotenv').config()
const SECRET_KEY = process.env.SECRET_KEY

function Auth()
{
    return (req,res,next) =>
    {
        const header = req.headers.Authorization
        const pieces = header.split(' ').length
        if(pieces == 2) header = header.split(' ')[1]
        try {
            const decodedToken = JWT.verify(header, SECRET_KEY)
            req.uid = decodedToken.userID
            next()
        } 
        catch (error) {
            console.log(error)
            res.status(400).json({message:error}).end()
        }
    }
}


module.exports = Auth