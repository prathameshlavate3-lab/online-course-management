const jwt = require("jsonwebtoken");

module.exports = function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || "").split(" ")[1];
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Admins only" });
    }
    next();
  } catch {
    res.status(401).json({ message: "Please log in" });
  }
};