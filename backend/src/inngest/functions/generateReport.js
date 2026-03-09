const inngest = require("../client");

exports.generateReport = inngest.createFunction(
  { id: "generate-monthly-report" },
  { event: "report.generate" },

  async ({ event, step }) => {

    const userId = event.data.userId;

    await step.run("generate report", async () => {

      console.log(`Generating report for ${userId}`);

      // Later you can call your AI report service here
    });

  }
);