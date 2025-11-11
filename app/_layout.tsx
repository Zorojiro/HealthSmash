import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { FitnessContext } from '../Context';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <FitnessContext>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="onboarding/welcome" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/profile-setup" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/weekly-goal" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/motivation" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/body-metrics" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/activity-level" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/focus-area" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/fitness-goals" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/fitness-level" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding/gender" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="workout" options={{ headerShown: false }} />
          <Stack.Screen name="fit" options={{ headerShown: false }} />
          <Stack.Screen name="rest" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="light" />
      </ThemeProvider>
    </FitnessContext>
  );
}
