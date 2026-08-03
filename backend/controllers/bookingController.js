const Booking = require("../models/Booking");
const Bus = require("../models/Bus");


// ===============================
// CREATE BOOKING
// ===============================

const createBooking = async (req, res) => {

    try {

       const {

    busId,
    passengerName,
    passengerAge,
    passengerGender,
    mobile,
    email,
    journeyDate,
    seatNumber

} = req.body;

const userId = req.user.id;
        const bus = await Bus.findById(busId);

        if (!bus) {

            return res.status(404).json({

                success: false,
                message: "Bus Not Found"

            });

        }

        const totalSeats = seatNumber.length;

        const totalAmount = totalSeats * bus.ticketPrice;

        const booking = await Booking.create({

            userId,

            partnerId: bus.partnerId,

            busId,

            passengerName,

            passengerAge,

            passengerGender,

            mobile,

            email,

            from: bus.from,

            destination: bus.destination,

            journeyDate,

            seatNumber,

            totalSeats,

            ticketPrice: bus.ticketPrice,

            totalAmount

        });

        res.status(201).json({

            success: true,

            message: "Booking Created Successfully",

            booking

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ===============================
// GET SINGLE BOOKING
// ===============================

const getBookingById = async (req, res) => {

    try {

        const booking = await Booking.findById(req.params.id)

          .populate("busId")

          .populate("userId");
        if (!booking) {

            return res.status(404).json({

                success: false,

                message: "Booking Not Found"

            });

        }

        res.status(200).json({

            success: true,

            booking

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};


// ===============================
// EXPORTS
// ===============================

module.exports = {

    createBooking,

    getBookingById

};