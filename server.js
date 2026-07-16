const express = require("express");
const notFound = require("./middlewares/notFound");
const logger = require("./middlewares/logger");
const path = require("path");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/profile", (req, res) => {
  res.render("profile", {
    name: "Yana",
    role: "Node.js course student",
    hobbies: ["Languages", "Reading", "Yoga"],
    isOnline: false,
  });
});

app.get("/students", (req, res) => {
  res.render("students", {
    students: [
      { name: "Оля", level: "junior" },
      { name: "Максим", level: "middle" },
      { name: "Ірина", level: "senior" },
    ],
  });
});

app.get("/crash", (req, res) => {
  throw new Error("Test error");
});

app.use(notFound);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("500", { message: "Something went wrong" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
