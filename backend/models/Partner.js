const mongoose = require("mongoose");


const partnerSchema = new mongoose.Schema(

{
    partnerName:{
        type:String,
        required:true,
        trim:true
    },


    businessName:{
        type:String,
        required:true,
        trim:true
    },


    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },


    phone:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },


    password:{
        type:String,
        required:true
    },


    address:{
        type:String,
        required:true,
        trim:true
    },


    city:{
        type:String,
        required:true,
        trim:true
    },


    businessType:{
        type:[String],
        enum:[
            "Bus",
            "Flight",
            "Hotel"
        ],
        required:true
    },


    profileImage:{
        type:String,
        default:""
    },


    isVerified:{
        type:Boolean,
        default:false
    }

},

{
    timestamps:true
}


);



module.exports = mongoose.model(
    "Partner",
    partnerSchema
);