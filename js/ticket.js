document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please Login First");

        window.location.href = "login.html";

        return;

    }

    const params = new URLSearchParams(window.location.search);

    const bookingId = params.get("id");

    if (!bookingId) {

        alert("Booking Not Found");

        window.location.href = "index.html";

        return;

    }

    try {

        const response = await fetch(

            `http://localhost:5000/api/bookings/${bookingId}`,

            {

                headers: {

                    Authorization: "Bearer " + token

                }

            }

        );

        const data = await response.json();

        if (!data.success) {

            alert(data.message);

            return;

        }

        const booking = data.booking;

        const bus = booking.busId;

        document.getElementById("ticketDetails").innerHTML = `

<div class="ticket-body">

<div class="box">

<h2>Passenger Details</h2>

<p><strong>Name :</strong> ${booking.passengerName}</p>

<p><strong>Age :</strong> ${booking.passengerAge}</p>

<p><strong>Gender :</strong> ${booking.passengerGender}</p>

<p><strong>Mobile :</strong> ${booking.mobile}</p>

<p><strong>Email :</strong> ${booking.email}</p>

</div>

<div class="box">

<h2>Journey Details</h2>

<p><strong>Bus :</strong> ${bus.busName}</p>

<p><strong>Bus Number :</strong> ${bus.busNumber}</p>

<p><strong>Route :</strong> ${booking.from} → ${booking.destination}</p>

<p><strong>Date :</strong> ${booking.journeyDate}</p>

<p><strong>Departure :</strong> ${bus.departureTime}</p>

<p><strong>Arrival :</strong> ${bus.arrivalTime}</p>

</div>

<div class="box">

<h2>Booking Details</h2>

<p><strong>Booking ID :</strong> ${booking._id}</p>

<p><strong>Seats :</strong> ${booking.seatNumber.join(", ")}</p>

<p><strong>Total Seats :</strong> ${booking.totalSeats}</p>

<p class="amount">

₹ ${booking.totalAmount}

</p>

<p>

<strong>Payment :</strong>

<span class="status">

${booking.paymentStatus}

</span>

</p>

<p>

<strong>Booking :</strong>

<span class="status">

${booking.bookingStatus}

</span>

</p>

</div>

<div class="box">

<h2>Scan Ticket</h2>

<div id="qrcode"></div>

</div>

</div>

`;

        const qrData =

`Booking ID : ${booking._id}
Passenger : ${booking.passengerName}
Bus : ${bus.busName}
Seats : ${booking.seatNumber.join(", ")}
Route : ${booking.from} → ${booking.destination}
Date : ${booking.journeyDate}`;


const upiId = "travelhub@upi";

const amount = Number(booking.totalAmount);


const upiLink =
`upi://pay?pa=${upiId}&pn=TravelHub&am=${amount}&cu=INR`;


console.log("UPI DATA:", upiLink);
console.log("LENGTH:", upiLink.length);


document.getElementById("qrcode").innerHTML = "";


new QRCode(document.getElementById("qrcode"), {

    text: upiLink,

    width: 200,

    height: 200

});

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

});

document

.getElementById("downloadPDF")

.addEventListener("click", () => {

    const ticket =

    document.querySelector(".ticket-container");

    html2pdf()

    .from(ticket)

    .save("TravelHub-Ticket.pdf");

});