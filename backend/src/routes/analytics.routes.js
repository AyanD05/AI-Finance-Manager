const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { getAnomalyDetection } = require("../controllers/analytics.controller");
const { getHealthScore } = require("../controllers/analytics.controller");
const { getRecurringExpenses } = require("../controllers/analytics.controller");

const {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrend
} = require("../controllers/analytics.controller");
const { getAIInsights } = require("../controllers/analytics.controller");
const { getBudgetPrediction } = require("../controllers/analytics.controller");

router.get("/summary", authMiddleware, getSummary);
router.get("/categories", authMiddleware, getCategoryBreakdown);
router.get("/monthly", authMiddleware, getMonthlyTrend);




router.get("/budget-prediction", authMiddleware, getBudgetPrediction);




router.get("/recurring", authMiddleware, getRecurringExpenses);
router.get("/ai-insights", authMiddleware, getAIInsights);
router.get("/anomaly", authMiddleware, getAnomalyDetection);
router.get("/health-score", authMiddleware, getHealthScore);

module.exports = router;


