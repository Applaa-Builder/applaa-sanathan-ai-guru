import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dailyHoroscopes } from '@/constants/dailyHoroscopes';
import { zodiacSigns } from '@/constants/zodiacSigns';

type AstrologyState = {
  userZodiacSign: string | null;
  dailyHoroscope: any | null;
  birthChart: any | null;
  savedReadings: any[];
  recentReadings: any[];
  
  // Actions
  setUserZodiacSign: (sign: string) => void;
  fetchDailyHoroscope: (sign: string) => Promise<void>;
  generateBirthChart: (date: string, time: string, location: string) => Promise<void>;
  saveReading: (reading: any) => void;
  addRecentReading: (reading: any) => void;
  clearRecentReadings: () => void;
};

export const useAstrologyStore = create<AstrologyState>()(
  persist(
    (set, get) => ({
      userZodiacSign: null,
      dailyHoroscope: null,
      birthChart: null,
      savedReadings: [],
      recentReadings: [],
      
      setUserZodiacSign: (sign) => {
        set({ userZodiacSign: sign });
      },
      
      fetchDailyHoroscope: async (sign) => {
        // In a real app, this would fetch from an API
        // Here we're using mock data
        const signLower = sign.toLowerCase();
        if (dailyHoroscopes[signLower]) {
          set({ dailyHoroscope: dailyHoroscopes[signLower] });
        }
      },
      
      generateBirthChart: async (date, time, location) => {
        // Simulate API call to generate birth chart
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock birth chart data
        const mockChart = {
          date,
          time,
          location,
          sunSign: "Leo",
          moonSign: "Cancer",
          ascendant: "Virgo",
          houses: {
            first: "Virgo",
            second: "Libra",
            third: "Scorpio",
            fourth: "Sagittarius",
            fifth: "Capricorn",
            sixth: "Aquarius",
            seventh: "Pisces",
            eighth: "Aries",
            ninth: "Taurus",
            tenth: "Gemini",
            eleventh: "Cancer",
            twelfth: "Leo"
          },
          planets: {
            sun: { sign: "Leo", house: 12, degree: 15 },
            moon: { sign: "Cancer", house: 11, degree: 23 },
            mercury: { sign: "Leo", house: 12, degree: 5 },
            venus: { sign: "Virgo", house: 1, degree: 2 },
            mars: { sign: "Gemini", house: 10, degree: 18 },
            jupiter: { sign: "Taurus", house: 9, degree: 27 },
            saturn: { sign: "Pisces", house: 7, degree: 8 },
            uranus: { sign: "Taurus", house: 9, degree: 12 },
            neptune: { sign: "Pisces", house: 7, degree: 29 },
            pluto: { sign: "Capricorn", house: 5, degree: 3 }
          },
          aspects: [
            { planets: ["sun", "moon"], type: "trine", orb: 2.3 },
            { planets: ["venus", "mars"], type: "square", orb: 1.7 },
            { planets: ["jupiter", "saturn"], type: "opposition", orb: 3.1 }
          ]
        };
        
        set({ birthChart: mockChart });
      },
      
      saveReading: (reading) => {
        const currentReadings = get().savedReadings;
        set({ savedReadings: [...currentReadings, reading] });
      },
      
      addRecentReading: (reading) => {
        const currentReadings = get().recentReadings;
        // Keep only the last 5 readings
        const updatedReadings = [reading, ...currentReadings].slice(0, 5);
        set({ recentReadings: updatedReadings });
      },
      
      clearRecentReadings: () => {
        set({ recentReadings: [] });
      }
    }),
    {
      name: 'astrology-data-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);