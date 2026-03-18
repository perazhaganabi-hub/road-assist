const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// ⛽ Petrol bunk
app.post("/petrol", async (req, res) => {
  const { lat, lon } = req.body;

  const query = `
  [out:json];
  node["amenity"="fuel"](around:3000,${lat},${lon});
  out;
  `;

  try {
    const response = await axios.post(
      "https://overpass-api.de/api/interpreter",
      query
    );
    res.json(response.data.elements);
  } catch {
    res.status(500).json({ error: "Error fetching petrol bunk" });
  }
});

// 🔧 Mechanic
app.post("/mechanic", async (req, res) => {
  const { lat, lon } = req.body;

  const query = `
  [out:json];
  node["shop"="car_repair"](around:3000,${lat},${lon});
  out;
  `;

  try {
    const response = await axios.post(
      "https://overpass-api.de/api/interpreter",
      query
    );
    res.json(response.data.elements);
  } catch {
    res.status(500).json({ error: "Error fetching mechanic" });
  }
});

app.listen(3000, () => {
  console.log("🔥 Server running at http://localhost:3000");
});