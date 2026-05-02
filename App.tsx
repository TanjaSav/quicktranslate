import "./global.css";

import { StatusBar } from "expo-status-bar";
import { TranslateScreen } from "./src/screens/TranslateScreen";

export default function App() {
  return (
    <>
      {/* Main application screen */}
      <TranslateScreen />

      {/* Controls the phone status bar style */}
      <StatusBar style="dark" />
    </>
  );
}