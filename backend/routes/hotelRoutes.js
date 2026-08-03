const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {

    addHotel,
    getAllHotels,
    getHotelById

} = require("../controllers/hotelController");


// ==============================
// ADD HOTEL
// ==============================

router.post(

    "/add",

    upload.single("hotelImage"),

    addHotel

);


// ==============================
// GET ALL HOTELS
// ==============================

router.get(

    "/",

    getAllHotels

);


// ==============================
// GET SINGLE HOTEL
// ==============================

router.get(

    "/:id",

    getHotelById

);

module.exports = router;