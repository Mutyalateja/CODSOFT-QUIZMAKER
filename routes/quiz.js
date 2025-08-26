const express = require("express");
const router = express.Router();  // ← define router first

// Example route
router.get("/", (req, res) => {
  res.json({ message: "Quiz API working!" });
});

module.exports = router;  // ← export the router directly
