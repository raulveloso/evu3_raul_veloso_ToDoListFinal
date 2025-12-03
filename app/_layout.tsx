import AuthProvider from '@/components/context/auth-context';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: 'login',
};

export default function RootLayout() {
  return (
    <>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="login" options={{
            title: 'Login',
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#0f0f0f',
            },
            headerTintColor: '#1DB954',
            headerTitleStyle: {
              fontWeight: 'bold',
            }
          }} />
          <Stack.Screen name="(tabs)" options={{
            headerShown: false,
          }} />
        </Stack>
      </AuthProvider>
      <StatusBar style="auto" />
    </>
  );
}