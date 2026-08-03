const express = require("express");

const router = express.Router();


const upload = require("../middleware/upload");


const {

addBus,

getAllBuses,

getBusById

}=require("../controllers/busController");



// ADD BUS

router.post(

"/add",

upload.single("busImage"),

addBus

);



// ALL BUSES

router.get(

"/",

getAllBuses

);



// SINGLE BUS

router.get(

"/:id",

getBusById

);



module.exports = router;