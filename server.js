const express = require('express')
const cors = require('cors')
const routes = require('./routes')
require('dotenv').config()

const dbHandler = require('./dbHandler')

const server = express()
const PORT = process.env.PORT

/*dbHandler.userTable.sync({alter: true})*/

server.use(express.json())
server.use(cors())
server.use(routes)

server.listen(PORT, ()=>{console.log("Fut ezen a porton: " + PORT)})
