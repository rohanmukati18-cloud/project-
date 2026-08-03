const express = require("express");

const router = express.Router();

const {

    registerUser,

    loginUser

} = require("../controllers/userController");


// ==========================
// User Register
// ==========================

router.post("/register", registerUser);


// ==========================
// User Login
// ==========================

router.post("/login", loginUser);


module.exports = router;