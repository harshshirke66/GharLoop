import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HouseholdProvider } from '../src/context/HouseholdContext';
import { Toast } from '../src/components/Toast';
import { AnimatedSplashScreen } from '../src/components/AnimatedSplashScreen';
import { Colors } from '../src/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <HouseholdProvider>
        <StatusBar style="dark" />
        <AnimatedSplashScreen />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding" options={{ headerShown: false, animation: 'fade' }} />
          <Stack.Screen name="today-brief" options={{ headerShown: false }} />
          <Stack.Screen name="product/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="scan/index" options={{ headerShown: false, animation: 'slide_from_bottom' }} />
          <Stack.Screen name="scan/bill" options={{ headerShown: false }} />
          <Stack.Screen name="scan/expiry" options={{ headerShown: false }} />
          <Stack.Screen name="scan/kitchen" options={{ headerShown: false }} />
          <Stack.Screen name="scan/buy-check" options={{ headerShown: false }} />
          <Stack.Screen name="what-changed" options={{ headerShown: false }} />
          <Stack.Screen name="shopping-mode" options={{ headerShown: false, animation: 'slide_from_bottom' }} />
          <Stack.Screen name="monthly-essentials" options={{ headerShown: false }} />
          <Stack.Screen name="family/new-request" options={{ headerShown: false, animation: 'slide_from_bottom' }} />
          <Stack.Screen name="family/request/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="notifications" options={{ headerShown: false }} />
          <Stack.Screen name="profile" options={{ headerShown: false }} />
          <Stack.Screen name="ask-gharloop" options={{ headerShown: false }} />
          <Stack.Screen name="memory" options={{ headerShown: false }} />
          <Stack.Screen name="smart-insights" options={{ headerShown: false }} />
        </Stack>
        <Toast />
      </HouseholdProvider>
    </SafeAreaProvider>
  );
}
