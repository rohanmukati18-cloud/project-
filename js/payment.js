document.addEventListener("DOMContentLoaded", async () => {

    // ===============================
    // LOGIN CHECK
    // ===============================

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please Login First");

        window.location.href = "login.html";

        return;

    }

    // ===============================
    // BOOKING ID
    // ===============================

    const params = new URLSearchParams(window.location.search);

    const bookingId = params.get("id");

    if (!bookingId) {

        alert("Booking Not Found");

        window.location.href = "buses.html";

        return;

    }

    let booking = {};

    // ===============================
    // LOAD BOOKING
    // ===============================

    try {

        const response = await fetch(

            `http://localhost:5000/api/bookings/${bookingId}`,

            {

                headers:{

                    Authorization:"Bearer " + token

                }

            }

        );

        const data = await response.json();

        if(!data.success){

            alert(data.message);

            return;

        }

        booking = data.booking;
        console.log("FULL BOOKING DATA:", booking);

        const upiId = "travelhub@upi";

const upiLink =
`upi://pay?pa=${upiId}&pn=TravelHub&am=${booking.totalAmount}&cu=INR`;

document.getElementById("upiId").innerText = upiId;

document.getElementById("qrcode").innerHTML = "";

new QRCode(document.getElementById("qrcode"), {

    text: upiLink,

    width: 220,

    height: 220

});

        document.getElementById("bookingSummary").innerHTML=`

        <h2>Booking Summary</h2>

        <p><strong>Passenger :</strong> ${booking.passengerName}</p>

        <p><strong>Bus :</strong> ${booking.busId ? booking.busId.busName : "N/A"}</p>

<p><strong>Route :</strong> 
${booking.busId ? booking.busId.from : booking.from} 
→ 
${booking.busId ? booking.busId.destination : booking.destination}
</p>

        <p><strong>Seats :</strong> ${booking.seatNumber.join(", ")}</p>

        <p><strong>Total Amount :</strong> ₹${booking.totalAmount}</p>

        `;

    }

    catch(error){

        console.log(error);

    }

    // ===============================
    // COPY UPI
    // ===============================

    document
    .getElementById("copyUPI")
    .addEventListener("click",()=>{

        navigator.clipboard.writeText("travelhub@upi");

        alert("UPI ID Copied");

    });

    // ===============================
    // PAYMENT
    // ===============================

    document
    .getElementById("payBtn")
    .addEventListener("click",async()=>{

        const paymentMethod=

        document.querySelector(

        "input[name='paymentMethod']:checked"

        ).value;

        try{

            const response=await fetch(

            "http://localhost:5000/api/payments/pay",

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json",

                    Authorization:"Bearer "+token

                },

                body:JSON.stringify({

                    bookingId:booking._id,

                    amount:booking.totalAmount,

                    paymentMethod

                })

            }

            );

            const data=await response.json();

            if(data.success){

                alert("Payment Successful");

                window.location.href=

                `ticket.html?id=${booking._id}`;

            }

            else{

                alert(data.message);

            }

        }

        catch(error){

            console.log(error);

            alert("Server Error");

        }

    });

});