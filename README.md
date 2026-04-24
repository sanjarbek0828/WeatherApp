# Atmosphere 🌤️

Atmosphere is a modern, sleek, and highly responsive weather dashboard application built with React and TypeScript. It provides real-time weather updates, 5-day forecasts, and hourly predictions wrapped in a beautiful glassmorphism design with fluid, smooth animations.

## ✨ Features

- **Real-Time Weather Data**: Get highly accurate current weather conditions for any city globally.
- **Advanced Forecasts**: Includes a comprehensive 5-day daily forecast and a detailed 24-hour hourly forecast.
- **Geolocation Support**: Instantly check the precise weather in your current physical location.
- **Quick Cities & History**: Fast, one-click access to weather data for major cities like Toshkent, Samarqand, Buxoro, and more.
- **Extreme Weather Alerts**: Intelligent visual indicators highlight extreme temperatures ("Juda issiq!" or "Juda sovuq!").
- **Smooth Animations**: High-quality, fluid UI transitions and micro-interactions powered by Framer Motion.
- **Modern UI/UX**: A dark-themed, glassmorphism aesthetic tailored for an immersive user experience.
- **Responsive Design**: Flawless interface adaptation across desktop, tablet, and mobile devices.

## 🛠 Technologies & Tools

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **API integration**: OpenWeatherMap API & Axios
- **Backend Proxy**: Express.js (Node.js)

## 🚀 Getting Started

Follow these instructions to set up the project on your local development environment.

### Prerequisites

Make sure you have the following installed on your machine:
- Node.js (v18 or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sanjarbek404/WeatherApp.git
   ```

2. Navigate into the project directory:
   ```bash
   cd atmosphere
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env` file in the root directory and add your OpenWeatherMap API key:

```env
OPENWEATHERMAP_API_KEY=your_api_key_here
```

### Running the Development Server

Start the full-stack development server (Vite + Express):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the app.

## 📁 Project Structure

```text
├── src/
│   ├── components/      # Reusable UI components (CurrentWeather, Forecast, QuickCities, etc.)
│   ├── hooks/           # Custom React hooks (useWeather)
│   ├── types/           # TypeScript interfaces and types
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # React entry point
│   └── index.css        # Global styles and Tailwind configuration
├── server.ts            # Express server for API routing
└── package.json         # Project metadata and dependencies
```

## 👨‍💻 Author

**Sanjarbek Otabekov**
- Email: sanjarbekotabekov010@gmail.com

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
