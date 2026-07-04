import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { FontSizeProvider } from '@/context/FontSizeContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <FontSizeProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        
        <Stack>
          {/* メインのタブ画面 */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          
          {/* もともとあったモーダル画面 */}
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />

          {/* 新しく追加した設定画面 */}
          <Stack.Screen name="settings" options={{ title: '設定', headerBackTitle: '戻る' }} />
          
          {/* ページが見つからない時の画面 */}
          <Stack.Screen name="+not-found" />
        </Stack>
        
        <StatusBar style="auto" />
      </ThemeProvider>
    </FontSizeProvider>
  );
}
