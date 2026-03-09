const express = require("express");
const { serve } = require("inngest/express");

const inngest = require("./client");
const { generateReport } = require("./functions/generateReport");

const router = express.Router();

router.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [generateReport]
  })
);

module.exports = router;