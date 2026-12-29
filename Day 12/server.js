const express = require("express")
require("dotenv").config()
const {success, error} = require("./util")
const usersRouter = require("./users")

const app = express()
app.use(express.json())
app.use("/users", usersRouter)

app.use((err, req, res, next) => {
    console.log("ERROR : ", err)
    res.json(error(err.message))
})

app.listen(process.env.PORT,(err) => {
    console.log(`server started at port ${process.env.PORT}`)
})