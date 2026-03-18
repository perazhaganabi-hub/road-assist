let lat, lon;

// 📍 Detect location
function getLocation(){
  navigator.geolocation.getCurrentPosition(pos=>{
    lat = pos.coords.latitude;
    lon = pos.coords.longitude;
    alert("Location detected ✅");
  });
}

// ⛽ Petrol
function loadPetrol(){

  fetch("/petrol",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({lat,lon})
  })
  .then(res=>res.json())
  .then(data=>{

    let div = document.getElementById("output");
    div.innerHTML = "<h2>Nearby Petrol Bunks</h2>";

    data.sort((a,b)=>{
      return getDistance(lat,lon,a.lat,a.lon) - getDistance(lat,lon,b.lat,b.lon);
    });

    data.forEach(p=>{

      let name = p.tags.name || "Petrol Bunk";

      div.innerHTML += `
      <div class="card" onclick="openMap(${p.lat},${p.lon})">
        ${name}<br>

        <button onclick="requestFuel(event,'${name}',${p.lat},${p.lon})">
          📩 Request Fuel
        </button>
      </div>
      `;
    });

  });
}

// 🔧 Mechanic
function loadMechanic(){

  fetch("/mechanic",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({lat,lon})
  })
  .then(res=>res.json())
  .then(data=>{

    let div = document.getElementById("output");
    div.innerHTML = "<h2>Nearby Mechanics</h2>";

    data.forEach(m=>{
      let name = m.tags.name || "Mechanic";

      div.innerHTML += `
      <div class="card" onclick="openMap(${m.lat},${m.lon})">
        ${name}
      </div>
      `;
    });

  });
}

// 🗺 Open route
function openMap(dlat,dlon){
  window.open(`https://www.google.com/maps/dir/?api=1&destination=${dlat},${dlon}`);
}

// 📩 Fuel request (SMS ready)
function requestFuel(e,name,dlat,dlon){

  e.stopPropagation();

  let msg = `Hello ${name},
I need fuel delivery.

My Location:
https://maps.google.com/?q=${lat},${lon}`;

  window.location.href = `sms:?body=${encodeURIComponent(msg)}`;
}

// 🚨 SOS
function sendSOS(){

  let msg = `EMERGENCY! I need help.
My Location:
https://maps.google.com/?q=${lat},${lon}`;

  window.location.href =
  `sms:6374493548?body=${encodeURIComponent(msg)}`;
}

// 📏 Distance calculation
function getDistance(lat1,lon1,lat2,lon2){

  let R = 6371;
  let dLat = (lat2-lat1)*Math.PI/180;
  let dLon = (lon2-lon1)*Math.PI/180;

  let a =
    Math.sin(dLat/2)*Math.sin(dLat/2) +
    Math.cos(lat1*Math.PI/180)*
    Math.cos(lat2*Math.PI/180)*
    Math.sin(dLon/2)*Math.sin(dLon/2);

  let c = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));

  return R*c;
}