import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import './global.css';


export default function RootLayout() {
  const [loaded] = useFonts({
    "ClashDisplay": require("../assets/fonts/ClashDisplay-Regular.otf"),
    "ClashDisplay-Bold": require("../assets/fonts/ClashDisplay-Bold.otf"),
    "ClashDisplay-Extralight": require("../assets/fonts/ClashDisplay-Extralight.otf"),
    "ClashDisplay-Light": require("../assets/fonts/ClashDisplay-Light.otf"),
    "ClashDisplay-Medium": require("../assets/fonts/ClashDisplay-Medium.otf"),
    "ClashDisplay-Semibold": require("../assets/fonts/ClashDisplay-Semibold.otf"),
  });

  return (
    <>
      <StatusBar barStyle='light-content' />
      <Stack screenOptions={{
        headerStyle: {
          backgroundColor: '#002330',
        },
        headerTitleStyle: {
          color: '#FFF'
        }
      }}>
        <Stack.Screen
          name="(tabs)"
          options={{
            title: 'Arena Atlas'
          }}
        />
      </Stack>
    </>
  );
}
