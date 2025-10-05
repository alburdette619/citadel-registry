import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CharacterDetails } from "../screens/CharacterDetails";
import { CharacterList } from "../screens/CharacterList";

const Stack = createNativeStackNavigator();

export const RootStack =() =>{
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={CharacterList} />
      <Stack.Screen name="Details" component={CharacterDetails} />
    </Stack.Navigator>
  );
}
