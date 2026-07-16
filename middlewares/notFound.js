module.exports = (req, res) => {
  res.status(404).type("text/plain").send("Page not found. Code 404.");
};
