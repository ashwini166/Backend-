const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded.id;

      next();
    } else {
      res.status(401);
      throw new Error("Not authorized, no token");
    }

  } catch (error) {
    res.status(401);
    next(error);
  }
};

module.exports = protect;