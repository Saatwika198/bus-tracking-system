let buses = [];

function loadBuses(){

fetch("/buses")
.then(res => res.json())
.then(data => {

buses = data;

displayBuses(buses);

document.getElementById("busCount").innerText = buses.length;

});

}

function displayBuses(list){

let rows = "";

list.forEach((bus,index)=>{

rows += `
<tr>
<td>${bus.bus_number}</td>
<td>${bus.driver_name}</td>
<td>${bus.driver_phone}</td>
<td>${bus.route}</td>
<td>${bus.start_time}</td>

<td>
<button onclick="editBus(${index})">Edit</button>
<button onclick="deleteBus(${index})">Delete</button>
</td>

</tr>
`;

});

document.getElementById("busTable").innerHTML = rows;

}


function addBus(){

const bus = {

bus_number: document.getElementById("bus_number").value,
driver_name: document.getElementById("driver_name").value,
driver_phone: document.getElementById("driver_phone").value,
route: document.getElementById("route").value,
start_time: document.getElementById("start_time").value

};

fetch("/addBus",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(bus)

})
.then(()=>loadBuses());

}


function deleteBus(index){

fetch("/deleteBus/"+index,{
method:"DELETE"
})
.then(()=>loadBuses());

}


function editBus(index){

const bus = buses[index];

document.getElementById("bus_number").value = bus.bus_number;
document.getElementById("driver_name").value = bus.driver_name;
document.getElementById("driver_phone").value = bus.driver_phone;
document.getElementById("route").value = bus.route;
document.getElementById("start_time").value = bus.start_time;

deleteBus(index);

}


function searchBus(){

const search = document.getElementById("searchBox").value.toLowerCase();

const filtered = buses.filter(bus =>
bus.bus_number.toLowerCase().includes(search)
);

displayBuses(filtered);

}


function filterRoute(){

const route = document.getElementById("routeFilter").value;

if(route==="all"){
displayBuses(buses);
return;
}

const filtered = buses.filter(bus=>bus.route===route);

displayBuses(filtered);

}

loadBuses();