const Payment = require("../models/Payment");
const Booking = require("../models/Booking");

const makePayment = async (req, res) => {

    try {

        console.log("===== PAYMENT API =====");
console.log(req.body);
console.log(req.user);
        const { bookingId, amount, paymentMethod } = req.body;

        const booking = await Booking.findById(bookingId);

        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking Not Found"
            });

        }

        const payment = await Payment.create({

            bookingId,
            userId: req.user.id,
            amount,
            paymentMethod,
            paymentStatus: "Success",
            transactionId: "TXN" + Date.now()

        });

        booking.paymentStatus = "Success";
        booking.bookingStatus = "Confirmed";

        await booking.save();

        res.status(201).json({

            success: true,
            payment

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

module.exports = {
    makePayment
};