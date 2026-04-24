import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Wind, Thermometer, Compass } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherProps {
  data: WeatherData;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
  const formatTemp = (temp: number) => Math.round(temp);
  
  const weather = data.weather[0];
  
  // Calculate visibility in km
  const visibility = (data as any).visibility ? Math.round((data as any).visibility / 1000) : 10;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full">
      <div className="py-8 md:py-12">
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-2 mb-2 overflow-hidden"
        >
          <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-xs whitespace-nowrap">Current Weather</span>
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent"></div>
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 flex items-center gap-4 md:gap-6">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {data.name}
          </motion.span>
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_0_25px_rgba(250,204,21,0.4)] text-yellow-400 flex shrink-0 items-center justify-center"
          >
            <WeatherIcon iconCode={weather.icon} className="w-full h-full" />
          </motion.div>
        </h1>
        <div className="flex flex-col md:flex-row md:items-end gap-2 md:gap-4 lg:gap-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="flex items-start"
          >
             <span className="text-8xl md:text-[140px] font-black leading-none bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
               {formatTemp(data.main.temp)}
             </span>
             <span className="text-4xl md:text-5xl font-light text-cyan-400 mt-2 md:mb-8 md:mt-0">°C</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:mb-8 md:ml-4"
          >
            <div className="flex items-center gap-3 mb-1">
              <p className="text-2xl font-medium text-white/90 capitalize">{weather.description}</p>
              {data.main.temp < 5 && (
                <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30 uppercase font-bold tracking-widest animate-pulse">
                  Juda sovuq!
                </span>
              )}
              {data.main.temp > 30 && (
                <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30 uppercase font-bold tracking-widest animate-pulse">
                  Juda issiq!
                </span>
              )}
            </div>
            <p className="text-white/40 font-mono text-sm uppercase tracking-widest mt-1">Feels like {formatTemp(data.main.feels_like)}°C</p>
          </motion.div>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 xl:grid-cols-4 gap-4 pb-0 mt-8 lg:mt-auto"
      >
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-5 rounded-[2rem] backdrop-blur-xl">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 whitespace-nowrap">Humidity</p>
          <p className="text-2xl font-bold">{data.main.humidity}<span className="text-cyan-400 text-sm ml-1">%</span></p>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-5 rounded-[2rem] backdrop-blur-xl">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 whitespace-nowrap">Wind Speed</p>
          <p className="text-2xl font-bold">{Math.round(data.wind.speed * 3.6)}<span className="text-cyan-400 text-sm ml-1">km/h</span></p>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-5 rounded-[2rem] backdrop-blur-xl">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 whitespace-nowrap">Pressure</p>
          <p className="text-2xl font-bold">{data.main.pressure}<span className="text-cyan-400 text-sm ml-1">hPa</span></p>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-5 rounded-[2rem] backdrop-blur-xl">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 whitespace-nowrap">Visibility</p>
          <p className="text-2xl font-bold">{visibility}<span className="text-cyan-400 text-sm ml-1">km</span></p>
        </motion.div>
      </motion.div>
    </div>
  );
};;
