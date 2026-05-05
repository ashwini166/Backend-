const User = require("../models/User");

exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    res.json(user);

  } catch (error) {
    next(error);
  }
};