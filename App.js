import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./pages/Home/Home";
import RoleSelect from "./pages/Roles/RoleSelect";
import Scan from "./pages/Scan/Scan";
import Verify from "./pages/Verification/Verify";

import { SafeAreaProvider } from "react-native-safe-area-context"; // ✅ Use Provider
import { StyleSheet } from "react-native";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider> {/* ✅ Wrap the app here */}
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RoleSelect"
            component={RoleSelect}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Scan" component={Scan} />
          <Stack.Screen name="Verify" component={Verify} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
});
