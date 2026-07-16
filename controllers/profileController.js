function getProfile(req, res) {
  res.render("profile", {
    name: "Yana",
    role: "Node.js course student",
    hobbies: ["Languages", "Reading", "Yoga"],
    isOnline: false,
  });
}

module.exports = getProfile;
