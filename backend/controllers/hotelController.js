const Hotel = require("../models/Hotel");

// ===============================
// ADD HOTEL
// ===============================

const addHotel = async (req, res) => {
  console.log("BODY =>", req.body);
console.log("FILE =>", req.file);

    try {

        const {

            partnerId,
            hotelName,
            hotelContact,
            location,
            address,
            roomType,
            totalRooms,
            roomPrice,
            availableRooms,
            facilities,
            description

        } = req.body;

        let image = "";

        if (req.file) {

            image = req.file.path;

        }

        const hotel = await Hotel.create({

            partnerId,

            hotelName,

            hotelContact,

            location,

            address,

            roomType,

            totalRooms,

            roomPrice,

            availableRooms,

            facilities: Array.isArray(facilities)
                ? facilities
                : [facilities],

            description,

            hotelImage: image

        });

        res.status(201).json({

            success: true,

            message: "Hotel Added Successfully",

            hotel

        });

    }

    catch (error) {

        console.log("HOTEL ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ===============================
// GET ALL HOTELS
// ===============================

const getAllHotels = async (req, res) => {

    try {

        const hotels = await Hotel.find();

        res.status(200).json({

            success: true,

            count: hotels.length,

            hotels

        });

    }

    catch (error) {

        console.log("GET HOTEL ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ===============================
// GET SINGLE HOTEL
// ===============================

const getHotelById = async (req, res) => {

    try {

        const hotel = await Hotel.findById(req.params.id);

        if (!hotel) {

            return res.status(404).json({

                success: false,

                message: "Hotel Not Found"

            });

        }

        res.status(200).json({

            success: true,

            hotel

        });

    }

    catch (error) {

        console.log("GET SINGLE HOTEL ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    addHotel,

    getAllHotels,

    getHotelById

};