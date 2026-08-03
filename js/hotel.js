const hotelForm = document.getElementById("hotelForm");

hotelForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    let facilities = [];

    document
        .querySelectorAll(".checkbox-group input:checked")
        .forEach(item => {

            facilities.push(item.value);

        });

   const formData = new FormData();

formData.append(
    "partnerId",
    "6a6cd60b19f87259e111a254"
);

    formData.append("hotelName",
        document.getElementById("hotelName").value
    );

    formData.append("hotelContact",
        document.getElementById("hotelContact").value
    );

    formData.append("location",
        document.getElementById("location").value
    );

    formData.append("address",
        document.getElementById("address").value
    );

    formData.append("roomType",
        document.getElementById("roomType").value
    );

    formData.append("totalRooms",
        document.getElementById("totalRooms").value
    );

    formData.append("roomPrice",
        document.getElementById("roomPrice").value
    );

    formData.append("availableRooms",
        document.getElementById("availableRooms").value
    );

    formData.append("description",
        document.getElementById("description").value
    );

    facilities.forEach(item => {

        formData.append("facilities", item);

    });

    const image = document.getElementById("hotelImage").files[0];

    if (image) {

        formData.append("hotelImage", image);

    }
    for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
}


    try {

        const response = await fetch(
            "http://localhost:5000/api/hotels/add",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (data.success) {

            alert("Hotel Added Successfully");

            hotelForm.reset();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});