import { Stack } from 'expo-router';

// The app starts at `/` (index), which the guard blocks, so the Stack falls back to `login`.
const signedIn = false;

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}
