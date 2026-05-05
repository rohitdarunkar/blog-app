const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");

const blogRoutes = require("./routes/blogRoutes");
const authRoutes = require("./routes/authRoutes"); // ✅ add this

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: true,
}));

mongoose.connect("mongodb://127.0.0.1:27017/blogApp")
  .then(() => console.log("DB Connected"));

app.use("/blogs", blogRoutes);
app.use("/auth", authRoutes); // ✅ add this

app.listen(3000, () => console.log("Server running"));