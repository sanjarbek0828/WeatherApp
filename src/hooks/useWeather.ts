import { useState, useCallback } from 'react';
import axios from 'axios';
import { WeatherData, ForecastData } from '../types/weather';

export function useWeather() {
  const [state, setState] = useState<{current: WeatherData | null, forecast: ForecastData | null, loading: boolean, error: string | null}>({
    current: null,
    forecast: null,
    loading: false,
    error: null,
  });

  const fetchWeather = useCallback(async (params: { city?: string; lat?: number; lon?: number }) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const qs = params.city 
        ? `?city=${encodeURIComponent(params.city)}`
        : `?lat=${params.lat}&lon=${params.lon}`;

      // We run concurrently for faster load
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(`/api/weather${qs}`),
        axios.get(`/api/forecast${qs}`)
      ]);

      setState({
        current: currentRes.data,
        forecast: forecastRes.data,
        loading: false,
        error: null,
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.error || err.message || 'Failed to fetch weather data',
      }));
    }
  }, []);

  const searchByCity = (city: string) => fetchWeather({ city });
  
  const searchByLocation = () => {
    if (!navigator.geolocation) {
      setState(prev => ({ ...prev, error: 'Geolocation is not supported by your browser' }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (err) => {
        setState(prev => ({ 
          ...prev, 
          loading: false, 
          error: 'Failed to access location. Please check your permissions or search by city.' 
        }));
      }
    );
  };

  return {
    ...state,
    searchByCity,
    searchByLocation,
  };
}
