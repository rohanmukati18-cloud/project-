const API_URL = "http://localhost:5000/api/users/register";

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    const city = document.getElementById("city").value.trim();

    const state = document.getElementById("state").value.trim();

    const pincode = document.getElementById("pincode").value.trim();

    if(password !== confirmPassword){

        alert("Passwords do not match");

        return;

    }


    try{

        const response = await fetch(API_URL,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

           body: JSON.stringify({

    name,

    phone,

    email,

    city,

    state,

    pincode,

    password

})


        });

        const data = await response.json();

        if(!response.ok){

            alert(data.message);

            return;

        }

        alert("Registration Successful");

        window.location.href="login.html";

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

});