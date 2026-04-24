import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { HourlyForecast } from './components/HourlyForecast';
import { QuickCities } from './components/QuickCities';
import { useWeather } from './hooks/useWeather';
import { WeatherIcon } from './components/WeatherIcon';

export default function App() {
  const { current, forecast, loading, error, searchByCity, searchByLocation } = useWeather();

  // Load initial theme and weather
  useEffect(() => {
    // Ilovaga kirganda avtomatik tarzda foydalanuvchi joylashuvini aniqlash.
    searchByLocation();
  }, []);

  // Avtomatik yangilanish - har 60 soniyada
  useEffect(() => {
    const interval = setInterval(() => {
      if (current) {
        searchByCity(current.name);
      }
    }, 60000); // 60s

    return () => clearInterval(interval);
  }, [current, searchByCity]);

  return (
    <div className="min-h-screen bg-[#050B18] text-slate-100 overflow-x-hidden font-sans relative flex flex-col selection:bg-cyan-900 selection:text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,#2D336B_0%,transparent_50%),radial-gradient(circle_at_20%_80%,#1B1E3F_0%,transparent_50%)] opacity-60 pointer-events-none"></div>
      
      <nav className="relative z-10 p-4 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-3 self-start md:self-auto"
        >
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>
          </div>
          <span className="text-xl font-bold tracking-tight">Atmosphere<span className="text-cyan-400">.</span></span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex-1 w-full max-w-md md:mx-12"
        >
          <SearchBar onSearch={searchByCity} onLocation={searchByLocation} isLoading={loading} />
        </motion.div>

        <div className="flex items-center gap-4 self-end md:self-auto hidden md:flex opacity-0 pointer-events-none">
          {/* Spacer to keep nav balanced */}
        </div>
      </nav>

      <main className="relative z-10 px-4 md:px-8 flex flex-col lg:flex-row gap-8 pb-12 flex-1">
        
        <section className="flex-1 flex flex-col justify-between relative">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                key="error"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 flex items-center justify-between backdrop-blur-md absolute top-0 w-full z-20"
              >
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {loading && !current && (
              <motion.div 
                key="loader"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center justify-center py-32 space-y-8 h-full"
              >
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-400/50 absolute"
                  />
                  <motion.div
                    animate={{ scale: [0.9, 1.1, 0.9] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] z-10"
                  >
                    <WeatherIcon iconCode="01d" className="w-10 h-10" />
                  </motion.div>
                </div>
                <motion.p 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-cyan-400/80 font-medium font-mono uppercase tracking-widest text-sm"
                >
                  Atmosfera o'qilmoqda...
                </motion.p>
              </motion.div>
            )}

            {!loading && current && (
              <motion.div 
                key="content"
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="h-full flex flex-col"
              >
                <CurrentWeather data={current} />
                {forecast && <HourlyForecast data={forecast} />}
                <QuickCities onSelectCity={searchByCity} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <AnimatePresence>
          {!loading && forecast && (
            <motion.aside 
              key="sidebar"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="w-full lg:w-[320px] bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-2xl p-8 flex flex-col shrink-0"
            >
              <Forecast data={forecast} />
            </motion.aside>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
