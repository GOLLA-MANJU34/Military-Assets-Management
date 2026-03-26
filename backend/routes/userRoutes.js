const router = require("express").Router();

const { registerUser, loginUser } = require("../controllers/userController");

// register
router.post("/register", registerUser);

// login
router.post("/login", loginUser);

module.exports = router;
