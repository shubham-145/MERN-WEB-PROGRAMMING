const db = require('../DB_Connection');

// 1. Get All Modules
async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules";
        const [rows] = await db.execute(sql);
        console.log(rows);

    } catch (err) {
        console.error('Error fetching modules:', err);
        throw err;
    }
}


// 2. Get Module By ID
async function getModuleById(id) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?";
        const [rows] = await db.execute(sql, [id]);
        console.log(rows[0] || null);

    } catch (err) {
        console.error('Error fetching module by ID:', err);
        throw err;
    }
}


// 3. Get Modules By Course ID
async function getModulesByCourseId(course_id) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?";
        const [rows] = await db.execute(sql, [course_id]);
        console.log(rows);

    } catch (err) {
        console.error('Error fetching modules by course ID:', err);
        throw err;
    }
}


// 4. Create Module
async function createModule(course_id, module_name, description, planned_hours, status) {
    try {
        const sql = `INSERT INTO modules (course_id, module_name, description, planned_hours, status) VALUES (?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            course_id,
            module_name,
            description,
            planned_hours,
            status
        ]);

        return {
            message: 'Module created successfully',
            module_id: result.insertId
        };

    } catch (err) {
        console.error('Error creating module:', err);
        throw err;
    }
}


// 5. Update Module
async function updateModule(
    module_id,
    course_id,
    module_name,
    description,
    planned_hours,
    status
) {
    try {
        const sql = `
            UPDATE modules
            SET course_id = ?,
                module_name = ?,
                description = ?,
                planned_hours = ?,
                status = ?
            WHERE module_id = ?
        `;

        const [result] = await db.execute(sql, [
            course_id,
            module_name,
            description,
            planned_hours,
            status,
            module_id
        ]);

        return result.affectedRows;

    } catch (err) {
        console.error('Error updating module:', err);
        throw err;
    }
}


// 6. Update Module Status
async function updateModuleStatus(module_id, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?";
        const [result] = await db.execute(sql, [status, module_id]);

        return result.affectedRows;

    } catch (err) {
        console.error('Error updating module status:', err);
        throw err;
    }
}


// 7. Delete Module
async function deleteModule(module_id) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?";
        const [result] = await db.execute(sql, [module_id]);

        return result.affectedRows;

    } catch (err) {
        console.error('Error deleting module:', err);
        throw err;
    }
}


module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourseId,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
