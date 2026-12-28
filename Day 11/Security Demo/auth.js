const jwt = require("jsonwebtoken")
require("dotenv").config()
const {success, error} = require("./util")

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]

    if(!token) {
        res.json(error("Invalid Token"))
        return
    }

    req.user = jwt.verify(token, process.env.JWT_SECRET)
    console.log("new req : ",req.url, "by user ",req.user)

    next()
}

module.exports = {authenticate}
