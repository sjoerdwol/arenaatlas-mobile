import TabBarIcon from "@/components/icons/tabBarIcon";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#07AA49',
        tabBarInactiveTintColor: '#FFF',
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#002330'
        }
      }}>
      <Tabs.Screen
        name="(_stadiums)"
        options={{ tabBarIcon: ({ color, size }) => <TabBarIcon color={color} icon='home' size={size} /> }}
      />
      <Tabs.Screen
        name="(community)"
        options={{ tabBarIcon: ({ color, size }) => <TabBarIcon color={color} icon='trophy' size={size} /> }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{ tabBarIcon: ({ color, size }) => <TabBarIcon color={color} icon='user-circle' size={size} /> }}
      />
    </Tabs>
  );
}