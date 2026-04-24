import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Current Weather
  app.get("/api/weather", async (req, res) => {
    let { city, lat, lon } = req.query;
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Missing OpenWeatherMap API Key. Please add it to your environment." });
    }

    try {
      let url = `${OPENWEATHER_BASE_URL}/weather?units=metric&appid=${apiKey}`;
      
      if (lat && lon) {
        url += `&lat=${lat}&lon=${lon}`;
      } else if (city) {
        url += `&q=${encodeURIComponent(city as string)}`;
      } else {
        return res.status(400).json({ error: "City or coordinates required" });
      }

      const response = await axios.get(url);
      res.json(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        return res.status(404).json({ error: "City not found" });
      }
      console.error("OpenWeather API Error:", error.response?.data || error.message);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // API Route: 5 Day Forecast
  app.get("/api/forecast", async (req, res) => {
    const { city, lat, lon } = req.query;
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Missing OpenWeatherMap API Key." });
    }

    try {
      let url = `${OPENWEATHER_BASE_URL}/forecast?units=metric&appid=${apiKey}`;
      
      if (lat && lon) {
        url += `&lat=${lat}&lon=${lon}`;
      } else if (city) {
        url += `&q=${encodeURIComponent(city as string)}`;
      } else {
        return res.status(400).json({ error: "City or coordinates required" });
      }

      const response = await axios.get(url);
      res.json(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        return res.status(404).json({ error: "City not found" });
      }
      res.status(500).json({ error: "Failed to fetch forecast data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();


