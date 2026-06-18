import { useState, useEffect } from 'react';

export interface GeolocationState {
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  error: string | null;
  loading: boolean;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    coordinates: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        coordinates: { lat: 12.5218, lng: 76.8951 }, // Mandya District Default
        error: 'Geolocation not supported. Defaulting to Mandya District.',
        loading: false,
      });
      return;
    }

    const successHandler = (position: GeolocationPosition) => {
      setState({
        coordinates: {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        },
        error: null,
        loading: false,
      });
    };

    const errorHandler = (error: GeolocationPositionError) => {
      setState((prev) => ({
        ...prev,
        coordinates: { lat: 12.5218, lng: 76.8951 }, // Mandya District Default
        error: `GPS Error: ${error.message}. Defaulting to Mandya District.`,
        loading: false,
      }));
    };

    // Watch position for live updates
    const watcherId = navigator.geolocation.watchPosition(
      successHandler,
      errorHandler,
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watcherId);
    };
  }, []);

  return state;
};
