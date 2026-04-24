import React from 'react';
import { motion } from 'motion/react';
import { ForecastData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface ForecastProps {
  data: ForecastData;
}

export const Forecast: React.FC<ForecastProps> = ({ data }) => {
  // Group forecast by day and get daily aggregates
  const getDailyForecasts = () => {
    const dailyData: Record<string, any[]> = {};
    
    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!dailyData[date]) {
        dailyData[date] = [];
      }
      dailyData[date].push(item);
    });

    // We only want the next 5 days
    const dates = Object.keys(dailyData).slice(0, 5);
    
    return dates.map((date, index) => {
      const dayData = dailyData[date];
      // Get the highest max and lowest min temps for the day
      const maxTemp = Math.max(...dayData.map(d => d.main.temp_max));
      const minTemp = Math.min(...dayData.map(d => d.main.temp_min));
      // Pick the icon from middle of the day (roughly 12:00)
      const middayReading = dayData.find(d => d.dt_txt.includes('12:00:00')) || dayData[0];
      
      return {
        date: new Date(dayData[0].dt * 1000),
        maxTemp: Math.round(maxTemp),
        minTemp: Math.round(minTemp),
        iconCode: middayReading.weather[0].icon,
        isToday: index === 0,
      };
    });
  };

  const dailyForecasts = getDailyForecasts();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold">5-Day Forecast</h3>
        <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-full border border-cyan-500/30 uppercase font-bold tracking-widest">Metric</span>
      </div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-6 flex-1"
      >
        {dailyForecasts.map((day, index) => (
          <motion.div variants={itemVariants} key={index} className="flex items-center justify-between group">
            <span className={`font-medium w-12 ${day.isToday ? 'text-cyan-400' : 'text-white/60'}`}>
              {day.isToday ? 'Today' : day.date.toLocaleDateString('en-US', { weekday: 'short' })}
            </span>
            <div className={`w-6 h-6 flex items-center justify-center ${day.isToday ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]' : 'text-white/80'}`}>
               <WeatherIcon iconCode={day.iconCode} className="w-full h-full" />
            </div>
            <div className="flex items-center gap-3 w-20 justify-end">
              <span className={`font-bold ${day.isToday ? 'text-cyan-400' : ''}`}>{day.maxTemp}°</span>
              <span className="text-white/30 text-sm hidden sm:inline-block">{day.minTemp}°</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-8 p-4 bg-white/5 border border-cyan-500/20 rounded-2xl"
      >
        <p className="text-[10px] text-white/40 uppercase font-bold mb-2">Atmospheric Health</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Air Quality</span>
          <span className="text-sm text-cyan-400">Good (32)</span>
        </div>
        <div className="mt-3 h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "32%" }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
          ></motion.div>
        </div>
      </motion.div>
    </>
  );
};
