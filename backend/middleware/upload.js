const multer = require("multer");
const path = require("path");
const fs = require("fs");



// Storage Setup

const storage = multer.diskStorage({


    destination: function(req, file, cb){


        let folder = "uploads";



        // Partner Image

        if(file.fieldname === "profileImage"){

            folder = "uploads/partners";

        }



        // Bus Image

        else if(file.fieldname === "busImage"){

            folder = "uploads/buses";

        }



        // Hotel Image

        else if(file.fieldname === "hotelImage"){

            folder = "uploads/hotels";

        }



        // Flight Image

        // else if(file.fieldname === "flightImage"){

        //     folder = "uploads/flights";

        // }




        // Folder create automatically

        if(!fs.existsSync(folder)){

            fs.mkdirSync(folder,{
                recursive:true
            });

        }




        cb(null,folder);



    },





    filename:function(req,file,cb){


        cb(

            null,

            Date.now() + path.extname(file.originalname)

        );


    }



});








// File Filter

const fileFilter = (req,file,cb)=>{


    const allowedTypes =
    /jpeg|jpg|png|webp/;



    const extname =
    allowedTypes.test(

        path.extname(file.originalname)
        .toLowerCase()

    );



    const mimetype =
    allowedTypes.test(
        file.mimetype
    );




    if(extname && mimetype){


        cb(null,true);


    }

    else{


        cb(
            new Error("Only Image Files Allowed")
        );


    }



};








// Multer Configuration


const upload = multer({


    storage:storage,


    fileFilter:fileFilter,


    limits:{


        fileSize:5 * 1024 * 1024


    }



});





module.exports = upload;