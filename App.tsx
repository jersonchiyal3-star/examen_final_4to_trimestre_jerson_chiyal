import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importar pantallas
import Home from "./pantallas/home";
import detalles from "./pantallas/detalles";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >

        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="detalles"
          component={detalles}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
