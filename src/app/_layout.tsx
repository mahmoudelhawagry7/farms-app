import '../rtl';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors } from '../theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* Fixed right-to-left layout for the whole app, on every platform. */}
      <View style={styles.root}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
            animation: 'slide_from_left',
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="cycle/new" />
          <Stack.Screen name="expenses/index" />
          <Stack.Screen name="expenses/new" />
          <Stack.Screen name="sales/new" />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, direction: 'rtl', backgroundColor: colors.bg },
});
