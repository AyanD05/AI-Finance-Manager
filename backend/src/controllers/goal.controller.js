const prisma = require("../config/prisma");

exports.createGoal = async (req, res) => {

  const { name, target } = req.body;

  const goal = await prisma.goal.create({
    data: {
      name,
      target,
      userId: req.user.id
    }
  });

  res.json(goal);
};

exports.getGoals = async (req, res) => {

  const goals = await prisma.goal.findMany({
    where: {
      userId: req.user.id
    }
  });

  res.json(goals);
};