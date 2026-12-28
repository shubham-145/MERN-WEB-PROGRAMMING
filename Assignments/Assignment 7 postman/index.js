const express = require("express")
const dotenv = require("dotenv")
dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000

const {getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updateUserStatus, deleteUser} = require("./models/userModel")
const {getAllCourses, getCourseById, createCourse, updateCourse, updateCourseStatus, deleteCourse} = require("./models/courseModel")
const {getAllModules, getModuleById, createModule, updateModule, updateModuleStatus, deleteModule} = require("./models/moduleModel")

app.use(express.json())


app.get("/users", async (req, res) => {
    try {
        const rows = await getAllUsers();

        console.log("Fetched Users:", rows);

        return res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get("/users/:id", async (req, res) => {
    try {
        const rows = await getUserById(req.params.id);

        console.log("Fetched User:", rows);

        return res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get("/users/:email", async (req, res) => {
    try {
        const rows = await getUserByEmail(req.params.email);

        console.log("Fetched User:", rows);

        return res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.post("/users", async (req, res) => {
    try {
        const { name, email, password, phone, designation, role, status } = req.body;
        const affectedRows = await createUser(name, email, password, phone, designation, role, status);

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            affectedRows
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.put("/users/:id", async (req, res) => {
    try {
        const { name, email, phone, designation } = req.body;
        const affectedRows = await updateUser(req.params.id, name, email, phone, designation);

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            affectedRows
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.put("/users/:id/status", async (req, res) => {
    try {
        const { status } = req.body;
        const affectedRows = await updateUserStatus(req.params.id, status);
        return res.status(200).json({
            success: true,
            message: "User status updated successfully",
            affectedRows
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.delete("/users/:id", async (req, res) => {
    try {
        const affectedRows = await deleteUser(req.params.id);

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            affectedRows
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// =================USER MODEL TESTING========================
// getAllUsers()
// getUserById(1)
// getUserByEmail("rahul@gmail.com")
// createUser("John Doe", "john@gmail.com", "password123", "1234567890", "Developer", "Admin", "Active")
// updateUser(1, "Jane Doe", "jane@gmail.com", "0987654321", "Manager")
// updateUserStatus(1, "Inactive")
// deleteUser(1)

// =================COURSE MODEL TESTING========================
// getAllCourses()
// getCourseById(1)
// createCourse(10, "JavaScript Fundamentals", "Learn the basics of JavaScript", "2023-01-01", "2023-03-01", 40)
// updateCourse(10, "JavaScript Advanced", "Learn advanced JavaScript concepts", "2023-01-01", "2023-03-01", 60)
// updateCourseStatus(10, "Inactive")
// deleteCourse(10)

// =================MODULE MODEL TESTING========================
// getAllModules()
// getModuleById(1)
// getModulesByCourseId(1)
// createModule(1, "Module 1", "Introduction to JavaScript", 10, "Active") 
// updateModule(1, 1, "Module 1 Updated", "Updated description", 12, "Inactive") 
// updateModuleStatus(1, "Active")
// deleteModule(1)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})