const express = require("express");

const router = express.Router();


// Controller Import

const {

    registerPartner,

    loginPartner


} = require("../controllers/partnerController");



// Multer Upload Import

const upload = require("../middleware/upload");





// =============================
// Partner Register
// =============================

router.post(

    "/register",

    upload.single("profileImage"),

    registerPartner

);





// =============================
// Partner Login
// =============================

router.post(

    "/login",

    loginPartner

);





module.exports = router;