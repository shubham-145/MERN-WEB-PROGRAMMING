const db = require('../DB_Connection')

async function getAllCourses() {
    try {
        const sql = "SELECT * FROM courses"
        const [rows,cols] = await db.execute(sql)
        console.log(rows)
    } catch (err) {
        console.error('Error fetching courses:', err)
        return []
    }
}

async function getCourseById(id){
    try{
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows, cols] = await db.execute(sql, [id])
        console.log(rows)
    }catch(err)
    {
        console.error('Error fetching course by ID:', err)
    }
}

async function createCourse(course_id, course_name,description, start_date, end_date, total_planned_hours){
    try{
        const sql = "INSERT INTO courses (course_id, course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?, ?)"
        const [rows, cols] = await db.execute(sql, [course_id, course_name, description, start_date, end_date, total_planned_hours])
        console.log('Course created successfully')
    }catch(err)
    {
        console.error('Error creating course:', err)
    }
}

async function updateCourse(course_id, course_name,description, start_date, end_date, total_planned_hours){
    try{
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?"
        const [rows, cols] = await db.execute(sql, [course_name, description, start_date, end_date, total_planned_hours, course_id])
        console.log('Affected Rows:',rows.affectedRows)
    }catch(err)
    {
        console.error('Error updating course:', err)
    }
}

async function updateCourseStatus(course_id, status){
    try{
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [rows, cols] = await db.execute(sql, [status, course_id])
        console.log("Affected Rows:",rows.affectedRows)
    }catch(err)
    {
        console.error('Error updating course:', err)
    }
}

async function deleteCourse(course_id){
    try{
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [rows, cols] = await db.execute(sql, [course_id])
        console.log("Affected Rows:",rows.affectedRows)
    }catch(err)
    {
        console.error('Error deleting course:', err)
    }
}

module.exports = { getAllCourses, getCourseById, createCourse, updateCourse, updateCourseStatus, deleteCourse }