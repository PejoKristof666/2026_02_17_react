const express = require('express')
const dbHandler = require('./dbHandler')
const router = express.Router()

const JWT = require('jsonwebtoken')
const SECRET_KEY = process.env.SECRET_KEY
const EXPIRES_IN = process.env.EXPIRES_IN

router.post('/registration', async (req,res) => {
    const {username,password,email,birthYear} = req.body

    if(!username || !password || !email || !birthYear) return res.status(400).json({message:'minden mezőt adj meg'}).end()

    const oneUser = await dbHandler.userTable.findOne({where:{email}})

    if(oneUser) return res.status(409).json({message:'Már létezik a felhasználó'}).end()
    
    await dbHandler.userTable.create({
        username,
        password,
        email,
        birthYear
    })
    return res.status(201).json({message:'Sikeres létrehozás'}).end()
})

router.post('/login', async (req,res) => {
    const {username,password} = req.body

    if(!username || !password) return res.status(400).json({message:'minden mezőt adj meg'}).end()

    const oneUser = await dbHandler.userTable.findOne({where:{username, password}})

    if(!oneUser) return res.status(409).json({message:'Nem létezik a felhasználó'}).end()
    
    const token = JWT.sign({userID:oneUser.ID}, SECRET_KEY, {expiresIn: EXPIRES_IN})
    return res.status(201).json({message:'Sikeres bejelentkezés', token}).end()
})

const lista = ['kolbasz','szalonna','kukorica']

router.get('/list', (req,res) => {
    return res.status(200).json({lista}).end()
})

router.post('/add', (req,res) => {
    const {item} = req.body
    lista.push(item)
    return res.status(201).json({message:'Sikeres létrehozás'}).end()
})

router.delete('/delete', (req,res) => {
    lista.pop()
    return res.status(200).json({message:'Sikeres törlés'}).end()
})

module.exports = router