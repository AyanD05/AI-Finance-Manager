const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { chatAdvisor } = require("../controllers/ai.controller");

router.post("/chat", authMiddleware, chatAdvisor);

module.exports = router;