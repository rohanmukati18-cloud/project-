const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    userId:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },



    partnerId:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Partner",

        required:true

    },



    busId:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Bus",

        required:true

    },



    passengerName:{

        type:String,

        required:true

    },



    passengerAge:{

        type:Number,

        required:true

    },



    passengerGender:{

        type:String,

        enum:["Male","Female","Other"],

        required:true

    },



    mobile:{

        type:String,

        required:true

    },



    email:{

        type:String,

        required:true

    },



    from:{

        type:String,

        required:true

    },



    destination:{

        type:String,

        required:true

    },



    journeyDate:{

        type:String,

        required:true

    },





       seatNumber:{
    type:[String],
    required:true
},

    



    totalSeats:{

        type:Number,

        required:true

    },



    ticketPrice:{

        type:Number,

        required:true

    },



    totalAmount:{

        type:Number,

        required:true

    },
      paymentMethod:{
    type:String,
    default:""
},

          transactionId:{
    type:String,
    default:""
},



    paymentStatus:{

        type:String,

        enum:["Pending","Success","Failed"],

        default:"Pending"

    },



    bookingStatus:{

        type:String,

        enum:["Pending","Confirmed","Cancelled"],

        default:"Pending"

    },
    bookingId:{
    type:String,
    unique:true
},



},

{

timestamps:true

});



module.exports = mongoose.model(

"Booking",

bookingSchema

);