function getStudents(req, res) {
  res.render("students", {
    students: [
      { name: "Оля", level: "junior" },
      { name: "Максим", level: "middle" },
      { name: "Ірина", level: "senior" },
    ],
  });
}

module.exports = getStudents;
