const registerForm = document.getElementById("registerForm");


registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();


    // Business Type Get

    const businessType = Array.from(
        document.querySelectorAll('input[name="businessType"]:checked')
    ).map(item => item.value);



    if (businessType.length === 0) {

        document.getElementById("message").innerText =
        "Please select Business Type";

        return;
    }



    // Image

    const profileImage =
    document.getElementById("profileImage").files[0];



    // FormData (For Image + Text Data)

    const formData = new FormData();



    formData.append(
        "partnerName",
        document.getElementById("partnerName").value
    );


    formData.append(
        "businessName",
        document.getElementById("businessName").value
    );


    formData.append(
        "email",
        document.getElementById("email").value
    );


    formData.append(
        "phone",
        document.getElementById("phone").value
    );


    formData.append(
        "password",
        document.getElementById("password").value
    );


    formData.append(
        "address",
        document.getElementById("address").value
    );


    formData.append(
        "city",
        document.getElementById("city").value
    );



    // Multiple Business Type

    businessType.forEach(type => {

        formData.append(
            "businessType",
            type
        );

    });



    // Image Add

    if(profileImage){

        formData.append(
            "profileImage",
            profileImage
        );

    }





    try {


        const response = await fetch(
            "http://localhost:5000/api/partners/register",
            {
                method:"POST",
                body:formData
            }
        );



        const data = await response.json();



        document.getElementById("message").innerText =
        data.message;



        if(data.success){


            setTimeout(()=>{

                window.location.href =
                "partner-login.html";

            },1000);


        }



    }
    catch(error){

        console.log(error);

        document.getElementById("message").innerText =
        "Server Error";

    }



});