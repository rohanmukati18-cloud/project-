document.addEventListener("DOMContentLoaded", async () => {


    console.log("Booking JS Loaded");


    // ============================
    // VARIABLES
    // ============================

    let bus = {};

    let selectedSeats = [];



    const bookingForm = document.getElementById("bookingForm");



    // ============================
    // GET BUS ID
    // ============================

    const params = new URLSearchParams(window.location.search);

    const busId = params.get("id");



    if (!busId) {

        alert("Invalid Bus");

        window.location.href = "buses.html";

        return;

    }





    // ============================
    // GET BUS DETAILS
    // ============================

    async function loadBus() {


        try {


            const response = await fetch(
                `http://localhost:5000/api/buses/${busId}`
            );


            const data = await response.json();



            if (!data.success) {


                alert("Bus Not Found");

                return;


            }



            bus = data.bus;



            generateSeats(bus.totalSeats);



        }


        catch(error) {


            console.log(error);

            alert("Server Error");


        }


    }





    // ============================
    // GENERATE SEATS
    // ============================

    function generateSeats(totalSeats) {



        const seatContainer =
        document.getElementById("seatContainer");



        seatContainer.innerHTML = "";



        for(let i = 1; i <= totalSeats; i++) {



            const seat = document.createElement("div");



            seat.className = "seat";



            seat.innerText = i;




            seat.onclick = () => {



                if(seat.classList.contains("booked")) {

                    return;

                }




                if(seat.classList.contains("selected")) {



                    seat.classList.remove("selected");



                    selectedSeats =
                    selectedSeats.filter(
                        item => item != i
                    );



                }

                else {



                    seat.classList.add("selected");



                    selectedSeats.push(i);



                }




                updateSummary();



            };



            seatContainer.appendChild(seat);



        }



    }





    // ============================
    // UPDATE SUMMARY
    // ============================

    function updateSummary() {



        document.getElementById("selectedSeats").innerText =
        selectedSeats.length;



        document.getElementById("totalAmount").innerText =
        selectedSeats.length * bus.ticketPrice;



    }







    // ============================
    // LOAD BUS
    // ============================

    loadBus();








    // ============================
    // BOOKING SUBMIT
    // ============================

    bookingForm.addEventListener("submit", async (e) => {



        e.preventDefault();




        // LOGIN CHECK

        const token = localStorage.getItem("token");




        if(!token) {



            alert("Please Login First");



            localStorage.setItem(
                "redirectAfterLogin",
                window.location.href
            );



            window.location.href = "login.html";



            return;



        }





        // SEAT CHECK

        if(selectedSeats.length === 0) {



            alert("Please Select At Least One Seat");

            return;


        }





        const bookingData = {



            busId: bus._id,



            passengerName:
            document.getElementById("passengerName").value,



            passengerAge:
            document.getElementById("passengerAge").value,



            passengerGender:
            document.getElementById("passengerGender").value,



            mobile:
            document.getElementById("mobile").value,



            email:
            document.getElementById("email").value,



            journeyDate:
            document.getElementById("journeyDate").value,



            seatNumber:selectedSeats,



            totalAmount:
            selectedSeats.length * bus.ticketPrice



        };






        try {



            const response = await fetch(

                "http://localhost:5000/api/bookings/add",

                {


                    method:"POST",


                    headers:{


                        "Content-Type":"application/json",


                        "Authorization":
                        "Bearer " + token


                    },


                    body:JSON.stringify(bookingData)


                }

            );





            const data = await response.json();






            if(data.success) {



                alert("Booking Created Successfully");




                localStorage.setItem(
                    "bookingId",
                    data.booking._id
                );





                window.location.href =
                "payment.html?id=" + data.booking._id;



            }

            else {



                alert(data.message);



            }




        }


        catch(error) {



            console.log(error);


            alert("Server Error");


        }




    });



});