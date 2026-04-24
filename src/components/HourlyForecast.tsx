import React from 'react';
import { motion } from 'motion/react';
import { ForecastData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  data: ForecastData;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ data }) => {
  // Take next 8 items (this represents 24 hours in 3-hour increments)
  const next24Hours = data.list.slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } }
  };

  return (
    <div className="mt-8 bg-white/5 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-white/60 uppercase tracking-widest">Soatbay prognoz (24 soat)</h3>
      </div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x"
      >
        {next24Hours.map((item, index) => {
          const date = new Date(item.dt * 1000);
          const isNow = index === 0;
          return (
            <motion.div 
              variants={itemVariants}
              key={item.dt} 
              className={`snap-center shrink-0 flex flex-col items-center justify-between p-4 rounded-2xl border ${
                isNow ? 'bg-cyan-500/20 border-cyan-500/30' : 'bg-white/5 border-white/10'
              } min-w-[90px]`}
            >
              <span className={`text-xs font-medium mb-3 ${isNow ? 'text-cyan-400' : 'text-white/60'}`}>
                {isNow ? 'Hozir' : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
              </span>
              
              <div className="h-10 w-10 flex items-center justify-center text-white/90 drop-shadow-md mb-2">
                <WeatherIcon iconCode={item.weather[0].icon} className="w-full h-full" />
              </div>
              
              <span className="text-lg font-bold">{Math.round(item.main.temp)}°</span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
