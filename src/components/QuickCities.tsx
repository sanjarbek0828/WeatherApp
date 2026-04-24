import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { WeatherIcon } from './WeatherIcon';

interface QuickCitiesProps {
  onSelectCity: (city: string) => void;
}

interface CityWeather {
  name: string;
  temp: number;
  iconCode: string;
}

export const QuickCities: React.FC<QuickCitiesProps> = ({ onSelectCity }) => {
  const [citiesData, setCitiesData] = useState<CityWeather[]>([]);
  const cities = ['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Nukus', 'Xiva'];

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const promises = cities.map(city => 
          axios.get(`/api/weather?city=${encodeURIComponent(city)}`)
        );
        const results = await Promise.allSettled(promises);
        
        const validData: CityWeather[] = [];
        results.forEach(res => {
          if (res.status === 'fulfilled' && res.value.data) {
            validData.push({
              name: res.value.data.name,
              temp: Math.round(res.value.data.main.temp),
              iconCode: res.value.data.weather[0].icon,
            });
          }
        });
        setCitiesData(validData);
      } catch (error) {
        console.error("Failed to fetch quick cities weather");
      }
    };

    fetchCities();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.4 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="mt-8">
      <h3 className="text-sm font-bold text-white/60 uppercase tracking-widest mb-4">Shaharlar ob-havosi</h3>
      <AnimatePresence>
        {citiesData.length > 0 && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {citiesData.map(city => (
              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                key={city.name}
                onClick={() => onSelectCity(city.name)}
                className="flex flex-col items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-colors backdrop-blur-md group relative overflow-hidden"
              >
                <span className="text-sm font-medium text-white/80 group-hover:text-cyan-400 transition-colors mb-2">
                  {city.name}
                </span>
                <div className="w-10 h-10 text-white/90 drop-shadow-md mb-2">
                  <WeatherIcon iconCode={city.iconCode} className="w-full h-full group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-xl font-bold mb-2">{city.temp}°C</span>
                
                {city.temp < 5 && (
                  <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30 uppercase font-bold tracking-widest block w-full text-center truncate">
                    Juda sovuq!
                  </span>
                )}
                {city.temp > 30 && (
                  <span className="text-[9px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30 uppercase font-bold tracking-widest block w-full text-center truncate">
                    Juda issiq!
                  </span>
                )}
                {/* Bo'sh joy ushlab turish uchun (layout buzulmasligi uchun) */}
                {city.temp >= 5 && city.temp <= 30 && (
                  <span className="text-[9px] px-2 py-0.5 block w-full text-transparent">
                    -
                  </span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
