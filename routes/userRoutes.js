const express = require("express");


const router = express.Router();

const { getProfile, updateProfile } = require("../controllers/userController");
const protect = require("../middlewares/authMiddleware");

router.get("/profile", protect, getProfile);

// NEW ROUTE
router.put("/profile", protect, updateProfile);

module.exports = router;