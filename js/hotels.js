/*
==================================
GET HOTELS FROM MONGODB
==================================
*/

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("hotelContainer");
    const searchBtn = document.getElementById("searchBtn");

    let hotels = [];

    // ==========================
    // LOAD HOTELS
    // ==========================

    async function loadHotels() {

        try {

            const response = await fetch("http://localhost:5000/api/hotels");

            const data = await response.json();

            if (data.success) {

                hotels = data.hotels;

                displayHotels(hotels);

            }

        } catch (error) {

            console.log(error);

        }

    }

    // ==========================
    // DISPLAY HOTELS
    // ==========================

    function displayHotels(hotelList) {

        container.innerHTML = "";

        if (hotelList.length === 0) {

            container.innerHTML = `
                <h2>No Hotel Available</h2>
            `;

            return;
        }

        hotelList.forEach((hotel) => {

            container.innerHTML += `

            <div class="hotel-card">

                <img src="http://localhost:5000/${hotel.hotelImage.replace(/\\/g,"/")}" alt="${hotel.hotelName}">

                <div class="hotel-content">

                    <h2>${hotel.hotelName}</h2>

                    <p>
                        <i class="fa-solid fa-location-dot"></i>
                        ${hotel.location}
                    </p>

                    <p>
                        <i class="fa-solid fa-bed"></i>
                        ${hotel.roomType}
                    </p>

                    <p>
                        Available Rooms :
                        ${hotel.availableRooms}
                    </p>

                    <h3>
                        ₹ ${hotel.roomPrice}
                    </h3>

                    <button onclick="window.location.href='hotel-booking.html?id=${hotel._id}'">
                        Book Now
                    </button>

                </div>

            </div>

            `;

        });

    }

    // ==========================
    // SEARCH HOTEL
    // ==========================

    searchBtn.addEventListener("click", () => {

        const city = document
            .getElementById("citySearch")
            .value
            .toLowerCase();

        const filteredHotels = hotels.filter((hotel) =>

            hotel.location.toLowerCase().includes(city)

        );

        displayHotels(filteredHotels);

    });

    loadHotels();

});