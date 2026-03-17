const express = require("express")
const app = express()

app.use(express.json())
app.use(express.static("public"))

const petrolBunks = require("./petrolbunks.json")
const mechanics = require("./mechanics.json")

function distance(lat1,lon1,lat2,lon2){
return Math.sqrt((lat1-lat2)**2+(lon1-lon2)**2)
}

app.post("/nearby",(req,res)=>{

const {lat,lon} = req.body

const bunks = petrolBunks.filter(b=>{
return distance(lat,lon,b.lat,b.lon) < 0.1
})

const mech = mechanics.filter(m=>{
return distance(lat,lon,m.lat,m.lon) < 0.1
})

res.json({
petrol:bunks,
mechanics:mech
})

})

app.listen(3000,()=>{
console.log("Server running on 3000")
})