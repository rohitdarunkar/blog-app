const Blog = require("../models/blogModel");

// CREATE BLOG
exports.createBlog = async (req, res) => {
  const { title, content } = req.body;

  const blog = await Blog.create({
    title,
    content,
    author: req.session.userId
  });

  res.send(blog);
};

// UPDATE BLOG
exports.updateBlog = async (req, res) => {
  const { id } = req.params;

  const blog = await Blog.findByIdAndUpdate(id, req.body, { new: true });

  res.send(blog);
};

// DELETE BLOG
exports.deleteBlog = async (req, res) => {
  const { id } = req.params;

  await Blog.findByIdAndDelete(id);

  res.send("Deleted successfully");
};

// GET BLOGS (pagination)
exports.getBlogs = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;

  const blogs = await Blog.find()
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.send(blogs);
};