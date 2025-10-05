import { NavigationContainer } from "@react-navigation/native";
import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query';
import { RootStack } from "./src/navigation/RootNavigator";


const queryClient = new QueryClient()

const App = () => {
  return (
    <NavigationContainer>
        <QueryClientProvider client={queryClient}>
          <RootStack />
        </QueryClientProvider>
    </NavigationContainer>
  );
}

export default App;
