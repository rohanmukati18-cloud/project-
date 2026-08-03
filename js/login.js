const API_URL = "http://localhost:5000/api/users/login";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message);

            return;

        }

        localStorage.setItem("token", data.token);

        localStorage.setItem("userId", data.user._id);

        localStorage.setItem("userName", data.user.name);

        localStorage.setItem("userEmail", data.user.email);

        alert("Login Successful");

        const redirectUrl = localStorage.getItem("redirectUrl");

if (redirectUrl) {

    localStorage.removeItem("redirectUrl");

    window.location.href = redirectUrl;

} else {

    window.location.href = "index.html";
}

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

});
