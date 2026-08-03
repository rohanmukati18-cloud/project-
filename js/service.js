/* =================================
        ADD BUS JAVASCRIPT
================================= */


const busForm = document.getElementById("busForm");


busForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    let facilities = [];

    document
        .querySelectorAll(".checkbox-group input:checked")
        .forEach(item => {
            facilities.push(item.value);
        });

    // Image
    let imageFile = document.getElementById("busImage").files[0];

    if (!imageFile) {
        alert("Please Select Bus Image");
        return;
    }

    // Form Data
    let formData = new FormData();

    const partnerId = localStorage.getItem("partnerId");

    if (!partnerId || partnerId === "undefined") {
        alert("Session expired. Please login again.");
        window.location.href = "partner-login.html";
        return;
    }

    formData.append("partnerId", partnerId);

    formData.append(
        "busName",
        document.getElementById("busName").value
    );

    formData.append(
        "busNumber",
        document.getElementById("busNumber").value
    );

    formData.append(
        "busType",
        document.getElementById("busType").value
    );

    const totalSeats = document.getElementById("seats").value;

    formData.append("totalSeats", totalSeats);
    formData.append("availableSeats", totalSeats);

    formData.append(
        "driverName",
        document.getElementById("driverName").value
    );

    formData.append(
        "driverMobile",
        document.getElementById("driverNumber").value
    );

    formData.append(
        "from",
        document.getElementById("from").value
    );

    formData.append(
        "destination",
        document.getElementById("destination").value
    );

    formData.append(
        "departureTime",
        document.getElementById("departure").value
    );

    formData.append(
        "arrivalTime",
        document.getElementById("arrival").value
    );

    formData.append(
        "ticketPrice",
        document.getElementById("price").value
    );

    // Array send
    facilities.forEach(item => {
        formData.append("facilities", item);
    });

    // Image send
    formData.append("busImage", imageFile);

    try {

        const response = await fetch(
            "http://localhost:5000/api/buses/add",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        console.log("Status:", response.status);
        console.log("Response:", data);

        if (data.success) {
            alert("Bus Added Successfully");
            busForm.reset();
        } else {
            alert(data.message);
        }

    }
    catch (error) {
        console.log(error);
        alert("Server Error");
    }

});