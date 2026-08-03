const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({

    partnerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Partner",
        required: true
    },

    hotelName: {
        type: String,
        required: true
    },

    hotelContact: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    address: {
        type: String,
        required: true
    },

    roomType: {
        type: String,
        required: true
    },

    totalRooms: {
        type: Number,
        required: true
    },

    roomPrice: {
        type: Number,
        required: true
    },

    availableRooms: {
        type: Number,
        required: true
    },

    facilities: [{
        type: String
    }],

    description: {
        type: String
    },

    hotelImage: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Hotel", hotelSchema);