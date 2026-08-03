document.addEventListener("DOMContentLoaded",()=>{


let flights = 
JSON.parse(localStorage.getItem("flights")) || [];



let container =
document.getElementById("flightContainer");



let searchBtn =
document.getElementById("searchBtn");





function displayFlights(flightList){


container.innerHTML = "";



if(flightList.length === 0){


container.innerHTML = `

<h2>
No Flight Available
</h2>

`;

return;

}





flightList.forEach(flight=>{



container.innerHTML += `


<div class="flight-card">



<img src="${flight.image}">






<div class="flight-content">





<h2>

${flight.airline}

</h2>








<p>

<i class="fa-solid fa-plane-departure"></i>


<strong>From:</strong>

${flight.from}


</p>








<p>

<i class="fa-solid fa-plane-arrival"></i>


<strong>To:</strong>

${flight.destination}


</p>








<p>

<i class="fa-solid fa-clock"></i>


Departure:

${flight.departureTime}


</p>








<p>

<i class="fa-solid fa-chair"></i>


Seats:

${flight.seats}


</p>








<p>

<i class="fa-solid fa-user"></i>


Pilot:

${flight.pilotName}


</p>








<h3>

₹ ${flight.price}

</h3>








<button>

Book Now

</button>





</div>




</div>


`;



});



}





// Show all flights

displayFlights(flights);








// Flight Search


searchBtn.addEventListener("click",()=>{


let from = 
document.getElementById("fromSearch")
.value
.toLowerCase();




let to = 
document.getElementById("toSearch")
.value
.toLowerCase();






let filteredFlights = flights.filter(flight=>{


return (

flight.from.toLowerCase().includes(from)

&&

flight.destination.toLowerCase().includes(to)

);


});





displayFlights(filteredFlights);



});



});