import React from 'react';
import { 
  Cloud, 
  CloudDrizzle, 
  CloudFog, 
  CloudLightning, 
  CloudRain, 
  CloudSnow, 
  Sun,
  Moon,
  Cloudy,
  HelpCircle
} from 'lucide-react';

interface WeatherIconProps {
  iconCode: string | number;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ iconCode, className }) => {
  // Map OpenWeather icon codes to Lucide icons
  // https://openweathermap.org/weather-conditions
  const code = String(iconCode);
  switch (code) {
    case '01d': return <Sun className={className} />;
    case '01n': return <Moon className={className} />;
    case '02d': case '02n': return <Cloudy className={className} />;
    case '03d': case '03n': 
    case '04d': case '04n': return <Cloud className={className} />;
    case '09d': case '09n': return <CloudDrizzle className={className} />;
    case '10d': case '10n': return <CloudRain className={className} />;
    case '11d': case '11n': return <CloudLightning className={className} />;
    case '13d': case '13n': return <CloudSnow className={className} />;
    case '50d': case '50n': return <CloudFog className={className} />;
    default: return <HelpCircle className={className} />;
  }
};

