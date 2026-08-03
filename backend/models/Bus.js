const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({

    partnerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Partner",
        required:true
    },

    // Bus Details
    busName:{
        type:String,
        required:true
    },

    busNumber:{
        type:String,
        required:true
    },

    busType:{
        type:String,
        required:true
    },

    // Image
    busImage:{
        type:String,
        required:true
    },

    // Seats
    totalSeats:{
        type:Number,
        required:true
    },

    availableSeats:{
        type:Number,
        required:true
    },

    // ✅ NEW - Booked Seats
    bookedSeats:{
        type:[String],
        default:[]
    },

    // Driver Details
    driverName:{
        type:String,
        required:true
    },

    driverMobile:{
        type:String,
        required:true
    },

    // Route Details
    from:{
        type:String,
        required:true
    },

    destination:{
        type:String,
        required:true
    },

    // Timing
    departureTime:{
        type:String,
        required:true
    },

    arrivalTime:{
        type:String,
        required:true
    },

    // Facilities
    facilities:[
        String
    ],

    // Pricing
    ticketPrice:{
        type:Number,
        required:true
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Bus", busSchema);