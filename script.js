let userLat
let userLon

const petrolBunks=[

{
name:"HP Petrol Pump - BR Agencies",
lat:10.7861,
lon:79.1385
},

{
name:"Bharat Petroleum - Medical College Road",
lat:10.7852,
lon:79.1400
},

{
name:"HP Petrol Pump - PK Petroleum Agencies",
lat:10.7888,
lon:79.1345
},

{
name:"PK Petrol Bunk - New Bus Stand",
lat:10.7895,
lon:79.1350
},

{
name:"Reliance Petrol Pump - Nirmala Nagar",
lat:10.7831,
lon:79.1423
},

{
name:"Indian Oil - VRK Fuels Ramani Nagar",
lat:10.7840,
lon:79.1410
},

{
name:"HP Petrol Pump - Ebenezer Fuels",
lat:10.7868,
lon:79.1378
},

{
name:"HP Petrol Pump - Sivaraman & Co",
lat:10.7848,
lon:79.1362
},

{
name:"Indian Oil - Sri Kirthi Agencies Vallam",
lat:10.7223,
lon:79.0838
},

{
name:"HP Petrol Pump - MPVR Petroleum",
lat:10.7920,
lon:79.1285
}

]

const mechanics=[

{name:"Vallam Bike Service",lat:10.7210,lon:79.0835},

{name:"Thanjavur Auto Garage",lat:10.7875,lon:79.1362},

{name:"Royal Bike Mechanic Shop",lat:10.7845,lon:79.1412},

{name:"Rahman Nagar Mechanic Works",lat:10.7839,lon:79.1398},

{name:"New Bus Stand Bike Service",lat:10.7890,lon:79.1340},

{name:"Ramani Nagar Auto Garage",lat:10.7842,lon:79.1405},

{name:"AVP Nagar Mechanic Shed",lat:10.7850,lon:79.1370},

{name:"Vallam Main Road Mechanic Shop",lat:10.7235,lon:79.0845}

]

function detectLocation(){

navigator.geolocation.getCurrentPosition(function(pos){

userLat=pos.coords.latitude
userLon=pos.coords.longitude

alert("Location detected!")

showMap()

})

}

function showMap(){

document.getElementById("map").innerHTML=

`<iframe
width="100%"
height="350"
src="https://www.openstreetmap.org/export/embed.html?bbox=${userLon-0.01}%2C${userLat-0.01}%2C${userLon+0.01}%2C${userLat+0.01}&layer=mapnik&marker=${userLat}%2C${userLon}">
</iframe>`

}

function distance(lat1,lon1,lat2,lon2){

return Math.sqrt((lat1-lat2)**2+(lon1-lon2)**2)

}

function showNearestPetrol(){

if(!userLat){

alert("Detect location first")

return

}

let nearest=null
let minDist=999

petrolBunks.forEach(b=>{

let d=distance(userLat,userLon,b.lat,b.lon)

if(d<minDist){

minDist=d
nearest=b

}

})

const div=document.getElementById("output")

div.innerHTML=

`<div class="card">
<b>Nearest Petrol Bunk:</b><br>
${nearest.name}
</div>`

}

function openFuelForm(){

if(!userLat){

alert("Detect location first")

return

}

document.getElementById("fuelForm").style.display="block"

}

function submitFuel(){

const name=document.getElementById("name").value
const phone=document.getElementById("phone").value
const litre=document.getElementById("litre").value

alert("Fuel request submitted!")

const message=

"Fuel Request\nName:"+name+
"\nPhone:"+phone+
"\nLitres:"+litre+
"\nLocation:\nhttps://maps.google.com/?q="+userLat+","+userLon

window.location.href=`sms:?body=${encodeURIComponent(message)}`

}

function showMechanics(){

const div=document.getElementById("output")

div.innerHTML="<h2>Nearby Mechanics</h2>"

mechanics.forEach(m=>{

div.innerHTML+=`
<div class="card">${m.name}</div>
`

})

}

function sendSOS(){

if(!userLat){

alert("Detect location first")

return

}

const phone="6374493548"

const msg=
"SOS ALERT!\nI need help.\nLocation:\nhttps://maps.google.com/?q="
+userLat+","+userLon

window.location.href=
`sms:${phone}?body=${encodeURIComponent(msg)}`

}
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// static folder serve
app.use(express.static(path.join(__dirname, "public")));

// root route fix
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
}); 