const express = require("express");
const router = express.Router();

const blogController = require("../controllers/blogController");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE BLOG
router.post("/create", authMiddleware, blogController.createBlog);

// UPDATE BLOG
router.put("/update/:id", authMiddleware, blogController.updateBlog);

// DELETE BLOG
router.delete("/delete/:id", authMiddleware, blogController.deleteBlog);

// GET ALL BLOGS (with pagination)
router.get("/", blogController.getBlogs);

module.exports = router;

