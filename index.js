const express = require('express')
const fs = require('fs')

const {connectMongoDb} = require('./connection')
const {logReqRes} = require("./middlewares")
const userRouter = require("./routes/user")



const app = express()
const port = 8000
//connection
connectMongoDb('mongodb://127.0.0.1:27017/youtube-app-1').then(()=> console.log("Mongodb Connected!"))

app.use(express.urlencoded({extended: false}))
app.use(logReqRes("log.txt"))

app.use('/api/users', userRouter)

app.listen(port,()=>{console.log(`Server Started at PORT: ${port}`)})