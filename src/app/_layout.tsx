import { DarkTheme, DefaultTheme, ThemeProvider, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { LugaresProvider } from "@/context/LugaresContext";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <LugaresProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="nuevo" options={{ title: "Nuevo lugar" }} />
          <Stack.Screen
            name="detalle"
            options={{ title: "Detalle del lugar" }}
          />
        </Stack>
      </LugaresProvider>
    </ThemeProvider>
  );
}
