import { useAppSelector } from "@/store/hooks";
import { Tabs, useRouter } from "expo-router";
import { Activity, Dumbbell, Home, User } from "lucide-react-native";
import React, { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TabIconProps = {
  color: string;
  size: number;
  focused: boolean;
};

type IconComponent = React.ComponentType<{ size?: number; color?: string }>;

const TabsLayout = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session, initialized } = useAppSelector((s) => s.auth);

  const tabBarBottom = Math.max(insets.bottom, 12) + 12;

  useEffect(() => {
    if (!initialized) return;
    if (!session) router.replace("/(auth)/login");
  }, [session, initialized, router]);

  const renderTabIcon = (
    Icon: IconComponent,
    { color, size, focused }: TabIconProps,
  ) => (
    <View
      className={`p-2 rounded-full ${focused ? "bg-rose-500" : "bg-transparent"}`}
    >
      <Icon size={size} color={focused ? "#F5F5F6" : color} />
    </View>
  );

  return (
    <View className="flex-1">
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#F5F5F6",
          tabBarInactiveTintColor: "#6B6B72",
          tabBarLabel: () => null,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            backgroundColor: "#1D1D21",
            borderTopWidth: 0,
            elevation: 5,
            height: 54,
            width: "80%",
            marginHorizontal: "10%",
            paddingBottom: 10,
            paddingTop: 8,
            position: "absolute",
            bottom: tabBarBottom,
            borderRadius: 30,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowOffset: { width: 0, height: 4 },
            shadowRadius: 12,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: (props) => renderTabIcon(Home, props),
          }}
        />
        <Tabs.Screen
          name="activity"
          options={{
            title: "Activity",
            tabBarIcon: (props) => renderTabIcon(Activity, props),
          }}
        />
        <Tabs.Screen
          name="workouts"
          options={{
            title: "Workout",
            tabBarIcon: (props) => renderTabIcon(Dumbbell, props),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: (props) => renderTabIcon(User, props),
          }}
        />
      </Tabs>
    </View>
  );
};

export default TabsLayout;
