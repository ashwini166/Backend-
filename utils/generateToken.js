const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" } // 👈 TOKEN EXPIRY ADDED
  );
};

module.exports = generateToken;