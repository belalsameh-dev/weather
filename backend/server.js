import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

const API_KEY = process.env.API_KEY;

app.get("/api/weather", async (req, res) => {
  const city = req.query.city;
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/api/forecast", async (req, res) => {
  const city = req.query.city;
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
