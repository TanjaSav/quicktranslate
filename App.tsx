import "./global.css";

import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { TranslateScreen } from "./src/screens/TranslateScreen";
import { HistoryScreen } from "./src/screens/HistoryScreen";
import { SavedScreen } from "./src/screens/SavedScreen";
import { TranslationProvider } from "./src/store/TranslationContext";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      {/* Provides history and saved translations to all screens */}
      <TranslationProvider>
        {/* Main navigation container */}
        <NavigationContainer>
          {/* Bottom tab navigation */}
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: "#0F766E",
              tabBarInactiveTintColor: "#94A3B8",
              tabBarStyle: {
                height: 76,
                paddingTop: 6,
                paddingBottom: 16,
                borderTopWidth: 0,
                backgroundColor: "#FFFFFF",
              },
              tabBarLabelStyle: {
                fontFamily: "Nunito_600SemiBold",
                fontSize: 12,
              },
            }}
          >
            {/* Translate tab */}
            <Tab.Screen
              name="Translate"
              component={TranslateScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="swap-horizontal"
                    size={size}
                    color={color}
                  />
                ),
              }}
            />
            {/* History tab */}
            <Tab.Screen
              name="History"
              component={HistoryScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="history"
                    size={size}
                    color={color}
                  />
                ),
              }}
            />

            {/* Saved tab */}
            <Tab.Screen
              name="Saved"
              component={SavedScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="bookmark-outline"
                    size={size}
                    color={color}
                  />
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </TranslationProvider>

      {/* Phone status bar */}
      <StatusBar style="dark" backgroundColor="#FFFFFF"/>
    </>
  );
}

