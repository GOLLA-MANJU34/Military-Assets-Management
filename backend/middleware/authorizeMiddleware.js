const authorizeMiddleware = (...allowedRole) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "User not Authenticated!",
        });
      }
      if (!allowedRole.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access Denied, Not have Permissions!",
        });
      }
      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Authorization Failed, Server issue!",
      });
    }
  };
};

module.exports = authorizeMiddleware;
