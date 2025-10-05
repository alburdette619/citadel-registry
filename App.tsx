import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "./src/navigation/RootNavigator";


const queryClient = new QueryClient()

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
        <NavigationContainer theme={DarkTheme}>
          <QueryClientProvider client={queryClient}>
            <RootStack />
          </QueryClientProvider>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
