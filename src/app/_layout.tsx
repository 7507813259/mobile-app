import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="electricity" />
      <Stack.Screen name="payment" />
      <Stack.Screen name="payment-status" />
    </Stack>
  );
}
