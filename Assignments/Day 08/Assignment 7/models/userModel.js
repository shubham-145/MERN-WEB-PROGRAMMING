const db = require('../DB_Connection')

async function getAllUsers() {
    try {
        const sql = "SELECT * FROM users"
        const [rows,cols] = await db.execute(sql)
        console.log(rows)
    } catch (err) {
        console.error('Error fetching users:', err)
        return []
    }
}

async function getUserById(id){
    try{
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows, cols] = await db.execute(sql, [id])
        console.log(rows)
    }catch(err)
    {
        console.error('Error fetching user by ID:', err)
    }
}

async function getUserByEmail(email){
    try{
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows, cols] = await db.execute(sql, [email])
        console.log(rows)
    }catch(err)
    {
        console.error('Error fetching user by email:', err)
    }
}

async function createUser(name, email, password, phone, designation, role, status){
    try{
        const sql = "INSERT INTO users (name, email, password, phone, designation, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)"
        const [rows, cols] = await db.execute(sql, [name, email, password, phone, designation, role, status])
        console.log('User created successfully')
    }catch(err)
    {
        console.error('Error creating user:', err)
    }
}

async function updateUser(user_id, name, email, phone, designation){
    try{
        const sql = "UPDATE users SET name = ?, email = ?, phone = ?, designation = ? WHERE user_id = ?"
        const [rows, cols] = await db.execute(sql, [name, email, phone, designation, user_id])
        console.log("Affected Rows:",rows.affectedRows)
    }catch(err)
    {
        console.error('Error updating user:', err)
    }
}

async function updateUserStatus(user_id, status){
    try{
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const [rows, cols] = await db.execute(sql, [status, user_id])
        console.log("Affected Rows:",rows.affectedRows)
    }catch(err)
    {
        console.error('Error updating user:', err)
    }
}

async function deleteUser(user_id){
    try{
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [rows, cols] = await db.execute(sql, [user_id])
        console.log("Affected Rows:",rows.affectedRows)
    }catch(err)
    {
        console.error('Error deleting user:', err)
    }
}

module.exports = { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updateUserStatus, deleteUser }