const express = require("express")
const db = require("./db")
const router = express.Router()
const jwt = require("jsonwebtoken")
require("dotenv").config()

const {success, error} = require("./util")
const {authenticate, authorize} = require("./auth")
const bcrypt = require("bcrypt")


router.post("/signin", async (req, res) =>{
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email = ?"
    const [rows] = await db.execute(sql, [email])

    if(rows.length == 0){
        res.json(error("Invalid email or password"))
        return
    }

    const user = rows[0]
    if(user.password === password){
        const token = jwt.sign({id : user.user_id, role : user.role}, process.env.JWT_SECRET)
        res.json(success({token,id:user.id, name:user.name,email:user.email}))
    }
    else{
        res.json(error("Invalid Email or Password"))
    }
})

// router.post("/signin", async (req, res) => {
//     const { email, password } = req.body;

//     const sql = "SELECT * FROM users WHERE email = ?";
//     const [rows] = await db.execute(sql, [email]);

//     if (rows.length == 0) {
//         return res.json(error("Invalid Email or Password"));
//     }

//     const user = rows[0];

//     const isMatched = await bcrypt.compare(password, user.password);

//     if (!isMatched) {
//         return res.json(error("Invalid Email or Password"));
//     }

//     const token = jwt.sign(
//         { id: user.user_id, role: user.role },
//         process.env.JWT_SECRET
//     );

//     res.json(success({
//         token,
//         id: user.user_id,
//         name: user.name,
//         email: user.email
//     }));
// });

router.patch("/changePass/:newPass", authenticate, async (req, res) => {
    const sql = "UPDATE users SET password = ? WHERE user_id = ?"
    const encPass = await bcrypt.hash(req.params.newPass, 10)
    const [rows] = await db.execute(sql, [encPass, req.user.id])
    res.json(success(`Password Changed : ${rows.affectedRows}`))
})

router.get("/profile", authenticate, async(req, res) => {
    const sql = "SELECT * FROM Users WHERE user_id = ?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = {...rows[0], password : "********"}
})

router.get("/", authenticate, authorize("Staff", "Admin"), async (req, res) =>{
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

router.patch("/:user_id/changePhone/:newPhone", authenticate, authorize("Admin"), async(req, res) => {
    const sql = "UPDATE users SET phone = ? WHERE user_id = ?"
    const [rows] = await db.execute(sql, [req.params.newPhone, req.params.user_id])
    res.json(success(`Phone No. Change SuccessFully \n Rows Affected : ${rows.affectedRows}`))
})

module.exports = router