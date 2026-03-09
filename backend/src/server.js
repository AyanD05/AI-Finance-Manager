require("dotenv").config();
const express=require("express");
const cors=require("cors");
const prisma = require("./config/prisma");
const healthRoutes = require("./routes/health.routes");
const userRoutes = require("./routes/user.routes");
const transactionRoutes = require("./routes/transaction.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const aiRoutes = require("./routes/ai.routes");
const goalRoutes = require("./routes/goal.routes");
const reportRoutes = require("./routes/report.routes");
const inngestServer = require("./inngest/server");

const app=express();



app.use(cors());
app.use(express.json());
app.use(inngestServer);

app.use("/users",userRoutes);
app.use("/health",healthRoutes);
app.use("/transactions", transactionRoutes);
app.use("/analytics", analyticsRoutes);

app.use("/ai", aiRoutes);
app.use("/goals", goalRoutes);
app.use("/reports", reportRoutes);

app.get("/",(req,res)=>{
    res.json({message:"AI Finance Backend Running"});
});



app.get("/test-db", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

const PORT=5000;


app.use((err, req, res, next) => {

 console.error(err);

 res.status(500).json({
   message: "Internal Server Error"
 });

});

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});