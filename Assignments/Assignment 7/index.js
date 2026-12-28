const {getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updateUserStatus, deleteUser} = require("./models/userModel")
const {getAllCourses, getCourseById, createCourse, updateCourse, updateCourseStatus, deleteCourse} = require("./models/courseModel")
const {getAllModules, getModuleById, createModule, updateModule, updateModuleStatus, deleteModule} = require("./models/moduleModel")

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