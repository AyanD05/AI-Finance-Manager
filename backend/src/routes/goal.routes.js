const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { createGoal, getGoals } = require("../controllers/goal.controller");

router.post("/", authMiddleware, createGoal);
router.get("/", authMiddleware, getGoals);

module.exports = router;