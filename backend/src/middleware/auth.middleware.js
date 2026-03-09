const { verifyToken } = require("@clerk/clerk-sdk-node");
const prisma = require("../config/prisma");

module.exports = async (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    const clerkId = payload.sub;

    // 🔥 Check if user exists in DB
    let user = await prisma.user.findUnique({
      where: { clerkId }
    });

    // 🔥 If not, create user automatically
    if (!user) {
      user = await prisma.user.create({
        data: {
          clerkId,
          email: payload.email_address || "unknown@example.com",
          name: payload.name || null
        }
      });
    }

    // Attach full DB user to request
    req.user = user;

    next();

  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};