import {
  DarkTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { rickAndMortyPalette } from './src/constants/colors';
import { RootStack } from './src/navigation/RootNavigator';

const queryClient = new QueryClient();

const appTheme: Theme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    background: rickAndMortyPalette.darkBackground,
    text: rickAndMortyPalette.neutral,
  },
};

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={appTheme}>
        <QueryClientProvider client={queryClient}>
          <View style={styles.container}>
            <RootStack />
          </View>
        </QueryClientProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: rickAndMortyPalette.darkBackground,
  },
});
