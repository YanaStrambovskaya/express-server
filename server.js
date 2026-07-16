const express = require("express");
const app = express();

const notFound = require("./middlewares/notFound");
const logger = require("./middlewares/logger");

app.use(logger);

app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.status(200).type("text/plain").send("Main page. Code 200 — success.");
});

app.get("/about", (req, res) => {
  res.status(200).type("text/plain").send("About us page. Code 200 — success.");
});

app.get("/error", (req, res) => {
  res.status(500).type("text/plain").send("Server error. Code 500.");
});

app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).type("text/plain").send(`User with id: ${id}`);
});

app.get("/search", (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res
      .status(400)
      .type("text/plain")
      .send(`There is no query in the request`);
  }
  res.status(200).type("text/plain").send(`You searched for: ${q}`);
});

app.get("/books/:id", (req, res) => {
  const { id } = req.params;
  const { lang, details } = req.query;
  const response = [
    `Book ID: ${id}`,
    `Language: ${lang ?? "default"}`,
    `Details: ${details ?? "false"}`,
  ].join("\n");
  res.status(200).type("text/plain").send(response);
});

app.get("/time", (req, res) => {
  res
    .status(200)
    .type("text/plain")
    .send(`Current time: ${new Date().toLocaleString("uk-UA")}`);
});

app.post("/feedback", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).type("text/plain").send(`Name is required`);
  }
  res
    .status(200)
    .type("text/plain")
    .send(`Thank you, ${name}! Your response was received.`);
});

app.get("/crash", (req, res) => {
  throw new Error("Test error");
});

app.use(notFound);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).type("text/plain").send("Something went wrong!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
