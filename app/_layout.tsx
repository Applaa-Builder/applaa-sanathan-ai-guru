import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/constants/colors";
import { useAuthStore } from "@/store/authStore";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { trpc, trpcClient } from "@/lib/trpc";

const queryClient = new QueryClient();

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) {
      console.error(error);
      throw error;
    }
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <RootLayoutNav />
      </QueryClientProvider>
    </trpc.Provider>
  );
}

function RootLayoutNav() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.primary,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="zodiac/[sign]" 
          options={{ 
            title: "Zodiac Sign",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="horoscope/[sign]" 
          options={{ 
            title: "Daily Horoscope",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="birthchart" 
          options={{ 
            title: "Birth Chart",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="compatibility" 
          options={{ 
            title: "Compatibility",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="ai-chat" 
          options={{ 
            title: "AI Astrologer",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="cosmic-weather" 
          options={{ 
            title: "Cosmic Weather",
            presentation: "card",
          }} 
        />
        <Stack.Screen 
          name="moon-phases" 
          options={{ 
            title: "Moon Phases",
            presentation: "card",
          }} 
        />
      </Stack>
    </>
  );
}