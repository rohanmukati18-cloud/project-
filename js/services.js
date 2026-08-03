let services=[];



function loadServices(){



let buses =
JSON.parse(localStorage.getItem("buses")) || [];

let hotels =
JSON.parse(localStorage.getItem("hotels")) || [];

let flights =
JSON.parse(localStorage.getItem("flights")) || [];




services=[];



buses.forEach(item=>{

services.push({

type:"bus",

name:item.name,

location:item.destination,

price:item.price

});


});





hotels.forEach(item=>{

services.push({

type:"hotel",

name:item.name,

location:item.location,

price:item.price

});


});





flights.forEach(item=>{

services.push({

type:"flight",

name:item.airline,

location:item.destination,

price:item.price

});


});




displayServices(services);


}





function displayServices(data){


let box=document.getElementById("serviceList");


box.innerHTML="";



if(data.length===0){


box.innerHTML=`

<h2>No Services Added</h2>

`;

return;


}




data.forEach((service,index)=>{



box.innerHTML += `


<div class="service-card">


<img src="images/default.jpg">


<div class="service-content">


<span class="type">

${service.type}

</span>


<h2>

${service.name}

</h2>


<p>

Location : ${service.location}

</p>


<div class="price">

₹ ${service.price}

</div>



<div class="buttons">


<button class="edit">

Edit

</button>


<button class="delete"
onclick="deleteService(${index})">

Delete

</button>


</div>


</div>


</div>


`;



});



}




function showServices(type){



if(type==="all"){

displayServices(services);

}

else{


let filtered =
services.filter(
item=>item.type===type
);


displayServices(filtered);


}


}





function deleteService(index){


if(confirm("Delete this service?")){


services.splice(index,1);


displayServices(services);


}


}





loadServices();