const express = require("express");

const router = express.Router();

const { getUsers } = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("/", authMiddleware, async (req, res) => {
  res.json({
    message: "Authenticated user",
    user: req.user
  });
});

module.exports = router;