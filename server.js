const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));

let totalEnergy = 0;

app.get("/api/data", (req, res) => {
  const voltage = (Math.random() * 5).toFixed(2);
  const current = (Math.random() * 0.02).toFixed(3); // mA range
  const power = (voltage * current).toFixed(4);

  totalEnergy += parseFloat(power);

  const vibrationLevels = ["LOW", "MEDIUM", "HIGH"];
  const vibration = vibrationLevels[Math.floor(Math.random() * 3)];

  res.json({
    voltage,
    current,
    power,
    energy: totalEnergy.toFixed(4),
    vibration,
    status: voltage > 2.5 ? "CHARGING" : "IDLE",
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
