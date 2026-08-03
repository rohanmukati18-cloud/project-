const loginForm = document.getElementById("loginForm");


loginForm.addEventListener("submit", async (e)=>{


    e.preventDefault();



    const email =
    document.getElementById("email").value;


    const password =
    document.getElementById("password").value;





    try{


        const response = await fetch(

            "http://localhost:5000/api/partners/login",

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },


                body:JSON.stringify({

                    email:email,

                    password:password

                })

            }

        );





        const data = await response.json();





        document.getElementById("message").innerText =
        data.message;





        if(data.success){



            // Save JWT Token

            localStorage.setItem(

                "partnerToken",

                data.token

            );





            // Save Partner Information

            localStorage.setItem(

                "partnerData",

                JSON.stringify(data.partner)

            );
            localStorage.setItem("partnerId", data.partner.id);





            setTimeout(()=>{


                window.location.href =
                "partner-dashboard.html";


            },1000);



        }



    }


    catch(error){


        console.log(error);


        document.getElementById("message").innerText =
        "Server Error";


    }



});