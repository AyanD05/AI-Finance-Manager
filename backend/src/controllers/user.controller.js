const prisma = require("../config/prisma");

exports.getUsers = async(req,res)=>{

 const users = await prisma.user.findMany();

 res.json(users);

};