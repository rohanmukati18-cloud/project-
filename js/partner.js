// /* ===========================================
//         PARTNER DASHBOARD JS - PART 3B
// =========================================== */


// const API = "http://localhost:5000/api";


// // ==============================
// // LOAD DASHBOARD DATA
// // ==============================


// document.addEventListener("DOMContentLoaded",()=>{

//     loadPartner();

//     loadCounts();

//     loadServices();

//     loadBookings();

// });




// // ==============================
// // LOAD PARTNER PROFILE
// // ==============================


// async function loadPartner(){

//     try{


//         let token = localStorage.getItem("partnerToken");


//         if(!token){

//             window.location.href="partner-login.html";

//             return;

//         }



//         let response = await fetch(
//             `${API}/partners/profile`,
//             {

//                 headers:{

//                     "Authorization":`Bearer ${token}`

//                 }

//             }
//         );



//         let data = await response.json();



//         document.getElementById("partnerName").innerText =
//         data.name;



//     }

//     catch(error){

//         console.log(error);

//     }

// }





// // ==============================
// // LOAD SERVICE COUNTS
// // ==============================


// async function loadCounts(){


// try{


// let token = localStorage.getItem("partnerToken");



// let response = await fetch(

// `${API}/partners/dashboard`,

// {

// headers:{

// "Authorization":`Bearer ${token}`

// }

// }

// );



// let data = await response.json();




// document.getElementById("totalBus").innerText =
// data.totalBus;



// document.getElementById("totalFlight").innerText =
// data.totalFlight;



// document.getElementById("totalHotel").innerText =
// data.totalHotel;



// document.getElementById("totalBooking").innerText =
// data.totalBooking;



// }

// catch(error){

// console.log(error);

// }



// }







// // ==============================
// // LOAD RECENT SERVICES
// // ==============================


// async function loadServices(){


// try{


// let token = localStorage.getItem("partnerToken");



// let response = await fetch(

// `${API}/services/my-services`,

// {

// headers:{

// "Authorization":`Bearer ${token}`

// }

// }

// );



// let services = await response.json();



// let container =
// document.getElementById("serviceContainer");



// container.innerHTML="";




// if(services.length===0){


// container.innerHTML=

// `

// <div class="empty-data">

// <i class="fa-solid fa-box-open"></i>

// <h3>No Services Added</h3>

// <p>Add your first bus, flight or hotel.</p>

// </div>

// `;

// return;


// }




// services.slice(0,3).forEach(service=>{



// container.innerHTML +=

// `

// <div class="service-card">


// <img src="${service.image || 'images/default.jpg'}">


// <div class="service-content">


// <h3>

// ${service.name}

// </h3>


// <p>

// Type : ${service.type}

// </p>


// <p>

// Location : ${service.location}

// </p>


// <div class="price">

// ₹ ${service.price}

// </div>


// </div>


// </div>


// `;



// });



// }

// catch(error){

// console.log(error);

// }


// }







// // ==============================
// // LOAD BOOKINGS
// // ==============================


// async function loadBookings(){


// try{


// let token = localStorage.getItem("partnerToken");



// let response = await fetch(

// `${API}/bookings/partner`,

// {

// headers:{

// "Authorization":`Bearer ${token}`

// }

// }

// );



// let bookings = await response.json();




// let table =
// document.getElementById("bookingTable");



// table.innerHTML="";





// if(bookings.length===0){


// table.innerHTML=

// `

// <tr>

// <td colspan="5">

// No Bookings Found

// </td>

// </tr>

// `;

// return;


// }





// bookings.forEach(booking=>{



// let statusClass="status-pending";



// if(booking.status==="Confirmed")

// statusClass="status-success";



// if(booking.status==="Cancelled")

// statusClass="status-cancel";





// table.innerHTML +=

// `

// <tr>


// <td>

// ${booking.customer}

// </td>



// <td>

// ${booking.service}

// </td>



// <td>

// ${booking.date}

// </td>



// <td>

// ₹${booking.amount}

// </td>



// <td>

// <span class="${statusClass}">

// ${booking.status}

// </span>

// </td>



// </tr>

// `;



// });




// }

// catch(error){

// console.log(error);

// }


// }