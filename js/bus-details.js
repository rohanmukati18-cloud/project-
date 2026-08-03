document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("busDetails");

    // Get Bus ID from URL
    const params = new URLSearchParams(window.location.search);
    const busId = params.get("id");

    // ==========================
    // GET BUS DETAILS
    // ==========================

    async function getBusDetails() {

        try {

            const response = await fetch(
                `http://localhost:5000/api/buses/${busId}`
            );

            const data = await response.json();

            if (data.success) {

                const bus = data.bus;

                let image = bus.busImage
                    ? "http://localhost:5000/" + bus.busImage.replace(/\\/g, "/")
                    : "images/default-bus.jpg";

                container.innerHTML = `

                <div class="image-box">

                    <img src="${image}" alt="${bus.busName}">

                </div>


                <div class="details-box">

                    <h1>${bus.busName}</h1>

                    <p><strong>Bus Number:</strong> ${bus.busNumber}</p>

                    <p><strong>Bus Type:</strong> ${bus.busType}</p>

                    <p><strong>Route:</strong> ${bus.from} → ${bus.destination}</p>

                    <p><strong>Departure:</strong> ${bus.departureTime}</p>

                    <p><strong>Arrival:</strong> ${bus.arrivalTime}</p>

                    <p><strong>Total Seats:</strong> ${bus.totalSeats}</p>

                    <p><strong>Available Seats:</strong> ${bus.availableSeats}</p>

                    <p><strong>Driver Name:</strong> ${bus.driverName}</p>

                    <p><strong>Driver Mobile:</strong> ${bus.driverMobile}</p>

                    <p><strong>Facilities:</strong> ${bus.facilities.join(", ")}</p>

                    <h2>₹ ${bus.ticketPrice}</h2>

                    <button onclick="bookBus('${bus._id}')">
                        Book Now
                    </button>

                </div>

                `;

            } else {

                container.innerHTML = `
                    <h2>Bus Not Found</h2>
                `;

            }

        } catch (error) {

            console.log(error);

            container.innerHTML = `
                <h2>Server Error</h2>
            `;

        }

    }

    getBusDetails();

});


// ==========================
// BOOK NOW
// ==========================

function bookBus(id) {

    const token = localStorage.getItem("token");

    if (!token) {

        localStorage.setItem(
            "redirectUrl",
            `booking.html?type=bus&id=${id}`
        );

        window.location.href = "login.html";
        return;
    }

    window.location.href = `booking.html?type=bus&id=${id}`;
}