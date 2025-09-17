export type UserBirthDetails = {
  date: string;
  time: string;
  location: string;
  latitude?: number;
  longitude?: number;
};

export type User = {
  id: string;
  email: string;
  name: string;
  birthDetails?: UserBirthDetails;
  sunSign?: string;
  moonSign?: string;
  risingSign?: string;
  savedReadings?: string[];
  preferences?: {
    notifications: boolean;
    darkMode: boolean;
    language: string;
  };
};