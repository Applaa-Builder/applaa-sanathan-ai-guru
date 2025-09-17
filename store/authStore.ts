import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserBirthDetails } from '@/types/user';

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  guestMode: boolean;
  
  // Actions
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  updateUser: (userData: Partial<User>) => void;
  updateBirthDetails: (details: UserBirthDetails) => void;
  resetError: () => void;
  googleSignIn: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  enableGuestMode: () => void;
  disableGuestMode: () => void;
};

// Mock authentication functions
const mockSignIn = async (email: string, password: string): Promise<User> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email === "test@example.com" && password === "password") {
    return {
      id: "user-123",
      email: "test@example.com",
      name: "Test User",
      sunSign: "Leo",
      preferences: {
        notifications: true,
        darkMode: false,
        language: "en"
      }
    };
  }
  
  throw new Error("Invalid email or password");
};

const mockSignUp = async (email: string, password: string, name: string): Promise<User> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, we would validate and create a user
  return {
    id: "user-" + Math.floor(Math.random() * 1000),
    email,
    name,
    preferences: {
      notifications: true,
      darkMode: false,
      language: "en"
    }
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      guestMode: true, // Start in guest mode by default
      
      signIn: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const user = await mockSignIn(email, password);
          set({ user, isAuthenticated: true, isLoading: false, guestMode: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "An unknown error occurred", 
            isLoading: false 
          });
        }
      },
      
      signUp: async (email, password, name) => {
        set({ isLoading: true, error: null });
        try {
          const user = await mockSignUp(email, password, name);
          set({ user, isAuthenticated: true, isLoading: false, guestMode: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "An unknown error occurred", 
            isLoading: false 
          });
        }
      },
      
      signOut: () => {
        set({ user: null, isAuthenticated: false, guestMode: true });
      },
      
      updateUser: (userData) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } });
        }
      },
      
      updateBirthDetails: (details) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ 
            user: { 
              ...currentUser, 
              birthDetails: details 
            } 
          });
        }
      },
      
      resetError: () => {
        set({ error: null });
      },
      
      googleSignIn: async () => {
        set({ isLoading: true, error: null });
        try {
          // Simulate Google sign in
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const user: User = {
            id: "google-user-" + Math.floor(Math.random() * 1000),
            email: "google-user@example.com",
            name: "Google User",
            preferences: {
              notifications: true,
              darkMode: false,
              language: "en"
            }
          };
          
          set({ user, isAuthenticated: true, isLoading: false, guestMode: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "Google sign in failed", 
            isLoading: false 
          });
        }
      },
      
      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        try {
          // Simulate password reset
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // In a real app, this would send a reset email
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "Password reset failed", 
            isLoading: false 
          });
        }
      },
      
      enableGuestMode: () => {
        set({ guestMode: true });
      },
      
      disableGuestMode: () => {
        set({ guestMode: false });
      }
    }),
    {
      name: 'astrology-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);