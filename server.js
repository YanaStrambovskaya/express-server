const express = require("express");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
const logger = require("./middlewares/logger");
const path = require("path");
const homeRouter = require("./routes/index");
const profileRouter = require("./routes/profile");
const studentsRouter = require("./routes/students");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", homeRouter);
app.use("/profile", profileRouter);
app.use("/students", studentsRouter);

app.get("/crash", (req, res) => {
  throw new Error("Test error");
});

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
