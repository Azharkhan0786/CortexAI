import redis from "../../shared/redis/redis.js";

const protect = async (req, res, next) => {
  try {
    // 1. Get session ID from browser cookie
    const sessionId = req.cookies?.session;

    if (!sessionId) {
      return res.status(401).json({
        message: "Unauthorized: Session cookie missing"
      });
    }

    // 2. Find session in Redis
    const session = await redis.get(`session-${sessionId}`);

    if (!session) {
      return res.status(401).json({
        message: "Session expired or invalid"
      });
    }

    // 3. Convert Redis string into JavaScript object
    req.user = JSON.parse(session);

    // 4. Allow request to continue
    next();

  } catch (error) {
    console.error("Auth middleware error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

export default protect;