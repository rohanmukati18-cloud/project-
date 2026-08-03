const Partner = require("../models/Partner");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



// ==========================
// Partner Register
// ==========================

const registerPartner = async (req, res) => {

    try {
console.log("BODY:", req.body);
        console.log("FILE:", req.file);
         
        const {
            partnerName,
            businessName,
            email,
            phone,
            password,
            address,
            city,
            businessType

        } = req.body;



        // Check Required Fields

        if(
            !partnerName ||
            !businessName ||
            !email ||
            !phone ||
            !password ||
            !address ||
            !city ||
            !businessType
        ){

            return res.status(400).json({

                success:false,
                message:"All fields are required"

            });

        }




        // Check Email Already Exists

        const emailExists = await Partner.findOne({
            email
        });


        if(emailExists){

            return res.status(400).json({

                success:false,
                message:"Email already registered"

            });

        }





        // Check Phone Already Exists

        const phoneExists = await Partner.findOne({
            phone
        });


        if(phoneExists){

            return res.status(400).json({

                success:false,
                message:"Phone already registered"

            });

        }





        // Password Hash

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );





        // Image Save Path

        let imagePath = "";


        if(req.file){

            imagePath = req.file.path;

        }






        // Create Partner


        const partner = await Partner.create({

            partnerName,

            businessName,

            email,

            phone,

            password:hashedPassword,

            address,

            city,



            businessType:

            Array.isArray(businessType)

            ? businessType

            : [businessType],




            profileImage:imagePath


        });







        res.status(201).json({

            success:true,

            message:"Partner Registered Successfully",

            partner


        });




    }

    catch(error){


        console.log(error);


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }

};









// ==========================
// Partner Login
// ==========================


const loginPartner = async (req,res)=>{


    try{


        const {
            email,
            password

        } = req.body;





        if(!email || !password){


            return res.status(400).json({

                success:false,

                message:"Email and Password required"

            });


        }







        const partner = await Partner.findOne({
            email
        });





        if(!partner){


            return res.status(404).json({

                success:false,

                message:"Partner not found"

            });


        }







        const isMatch = await bcrypt.compare(

            password,

            partner.password

        );






        if(!isMatch){


            return res.status(401).json({

                success:false,

                message:"Invalid Password"

            });


        }








        const token = jwt.sign(

            {
                id:partner._id,
                email:partner.email
            },


            process.env.JWT_SECRET,


            {
                expiresIn:"7d"
            }

        );







        res.status(200).json({

            success:true,

            message:"Login Successful",


            token,


            partner:{

                id:partner._id,

                partnerName:partner.partnerName,

                businessName:partner.businessName,

                email:partner.email,

                businessType:partner.businessType,

                profileImage:partner.profileImage

            }


        });





    }


    catch(error){


        console.log(error);


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }


};








module.exports = {


    registerPartner,

    loginPartner


};