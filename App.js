import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screen/LoginScreen";
import SignUpScreen from "./screen/SignUpScreen";
import ProfileScreen from "./screen/ProfileScreen";
import SkillsScreen from "./screen/SkillScreen";
import Idkscreen from "./screen/Idkscreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Hobby" component={SkillsScreen} />
        <Stack.Screen name="Idk" component={Idkscreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
