const Bus = require("../models/Bus");


const addBus = async (req, res) => {

    try {

           console.log(req.body);
        console.log(req.file);

        const {

            partnerId,

            busName,

            busNumber,

            busType,

            totalSeats,

            driverName,

            driverMobile,

            from,

            destination,

            departureTime,

            arrivalTime,

            facilities,

            ticketPrice,

            availableSeats


        } = req.body;



        let image = "";

        if(req.file){

            image = req.file.path;

        }



        const bus = await Bus.create({

            partnerId,

            busName,

            busNumber,

            busType,

            totalSeats,


            driverName,

            driverMobile,


            from,

            destination,


            departureTime,

            arrivalTime,


            facilities:
            Array.isArray(facilities)
            ?
            facilities
            :
            [facilities],


            ticketPrice,

            availableSeats,


            busImage:image


        });



        res.status(201).json({

            success:true,

            message:"Bus Added Successfully",

            bus

        });



    }

    catch(error){


        console.log("BUS ERROR:", error);


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};




// GET ALL BUSES

const getAllBuses = async (req, res) => {

    try {


        const buses = await Bus.find();


        res.status(200).json({

            success:true,

            count:buses.length,

            buses:buses

        });



    } catch(error){


        console.log("GET BUS ERROR:", error);


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};


// GET SINGLE BUS DETAILS

const getBusById = async (req, res) => {

    try {


        const bus = await Bus.findById(
            req.params.id
        );



        if(!bus){

            return res.status(404).json({

                success:false,

                message:"Bus Not Found"

            });

        }



        res.status(200).json({

            success:true,

            bus

        });



    } catch(error){


        console.log("GET SINGLE BUS ERROR:", error);


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};

module.exports = {

    addBus,

    getAllBuses,

    getBusById

};