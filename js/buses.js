document.addEventListener("DOMContentLoaded", () => {


    const container = document.getElementById("busContainer");

    const searchBtn = document.getElementById("searchBtn");


    let buses = [];



    // ===========================
    // GET BUSES FROM DATABASE
    // ===========================

    async function fetchBuses(){


        try{


            const response = await fetch(
                "http://localhost:5000/api/buses"
            );


            const data = await response.json();



            if(data.success){


                buses = data.buses;


                displayBuses(buses);


            }



        }
        catch(error){


            console.log(error);


            container.innerHTML = `
            
            <h2>
            Server Error
            </h2>

            `;


        }


    }






    // ===========================
    // DISPLAY ALL BUSES
    // ===========================

    function displayBuses(busList){


        container.innerHTML = "";



        if(busList.length === 0){


            container.innerHTML = `

            <h2 style="text-align:center;color:#666;">
                No Bus Available
            </h2>

            `;


            return;

        }





        busList.forEach(bus=>{


            let image = 
            bus.busImage
            ?
            "http://localhost:5000/" + 
            bus.busImage.replaceAll("\\","/")
            :
            "images/default-bus.jpg";





            container.innerHTML += `


            <div class="bus-card">



                <img src="${image}" 
                alt="${bus.busName}">





                <div class="bus-content">



                    <h2>
                    ${bus.busName}
                    </h2>



                    <p>
                    <i class="fa-solid fa-bus"></i>

                    <strong>
                    Type:
                    </strong>

                    ${bus.busType}

                    </p>





                    <p>
                    <i class="fa-solid fa-location-dot"></i>

                    <strong>
                    From:
                    </strong>

                    ${bus.from}

                    </p>





                    <p>
                    <i class="fa-solid fa-route"></i>

                    <strong>
                    Destination:
                    </strong>

                    ${bus.destination}

                    </p>





                    <p>
                    <i class="fa-solid fa-clock"></i>

                    <strong>
                    Departure:
                    </strong>

                    ${bus.departureTime}

                    </p>





                    <p>
                    <i class="fa-solid fa-clock"></i>

                    <strong>
                    Arrival:
                    </strong>

                    ${bus.arrivalTime}

                    </p>





                    





                    





                    <h3>
                    ₹ ${bus.ticketPrice}
                    </h3>





                    <button 
                    class="book-btn"
                    onclick="viewBus('${bus._id}')">

                    View Details

                    </button>




                </div>


            </div>



            `;



        });



    }






    // ===========================
    // SEARCH BUS
    // ===========================


    searchBtn.addEventListener("click",()=>{


        const from =
        document.getElementById("fromSearch")
        .value
        .toLowerCase()
        .trim();



        const to =
        document.getElementById("toSearch")
        .value
        .toLowerCase()
        .trim();





        const filteredBuses =
        buses.filter(bus=>{


            return (

                bus.from
                .toLowerCase()
                .includes(from)


                &&


                bus.destination
                .toLowerCase()
                .includes(to)

            );


        });



        displayBuses(filteredBuses);



    });





    fetchBuses();


});





// ===========================
// VIEW BUS DETAILS
// ===========================

function viewBus(id){


    window.location.href =
    `bus-details.html?id=${id}`;


}