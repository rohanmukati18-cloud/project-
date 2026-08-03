/* =================================
        ADD FLIGHT JAVASCRIPT
================================= */


const flightForm = document.getElementById("flightForm");



flightForm.addEventListener("submit",(e)=>{


e.preventDefault();




let facilities=[];



document
.querySelectorAll(".checkbox-group input:checked")
.forEach(item=>{


facilities.push(item.value);


});






let flightData={


airline:

document.getElementById("airlineName").value,



flightNumber:

document.getElementById("flightNumber").value,



aircraft:

document.getElementById("aircraftType").value,



totalSeats:

document.getElementById("totalSeats").value,



from:

document.getElementById("fromAirport").value,



destination:

document.getElementById("toAirport").value,



departure:

document.getElementById("departureTime").value,



arrival:

document.getElementById("arrivalTime").value,



duration:

document.getElementById("duration").value,



facilities:facilities,



price:

document.getElementById("ticketPrice").value,



availableSeats:

document.getElementById("availableSeats").value



};







console.log(flightData);






let flights =
JSON.parse(localStorage.getItem("flights")) || [];



flights.push(flightData);



localStorage.setItem(
"flights",
JSON.stringify(flights)
);





alert("Flight Added Successfully");



flightForm.reset();



});