const express = require("express");
const dotenv = require("dotenv");
dotenv.config()

const app = express()

app.use(express.json())

app.get('/greet', (req, res)=>{
    res.send("HELLO WORLD")
})

app.get('/sushil', (req, res)=>{
    res.send("HELLO SUSHIL")
})

app.post("/post/:name", (req, res)=>{
    console.log(req.params.name)
    res.send(`Data received successfully as ${req.params.name}`)
})

app.put("/put/:name", (req, res)=>{
    console.log(req.params.name)
    res.send(`Data updated successfully as ${req.params.name}`)
})  


app.listen(process.env.PORT, (err)=>{
    if(!err)
        console.log(`Server is running on port ${process.env.PORT}`)
    else
        console.log(`Error in running the server: ${err}`)
})

