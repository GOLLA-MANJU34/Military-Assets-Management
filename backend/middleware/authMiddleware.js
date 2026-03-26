const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      console.log(token);
    }

    if (!token) {
      console.log(token);
      return res.status(401).json({
        success: false,
        message: "Token Required!",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong!, server issue!",
    });
  }
};

module.exports = authMiddleware;
