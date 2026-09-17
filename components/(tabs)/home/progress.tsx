import { useAnimation } from "@/lib/hooks/useAnimation";
import React from "react";
import { Text, View, type DimensionValue } from "react-native";

interface ProgressProps {
  rightText: string;
  leftText: string;
  intake: number;
  goal: number;
}

export const Progress: React.FC<ProgressProps> = ({
  rightText,
  leftText,
  intake,
  goal,
}) => {
  const { progress } = useAnimation(intake, goal);
  const progressWidth = `${Math.round(progress * 100)}%` as DimensionValue;

  return (
    <View className="w-full gap-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-dmsans-bold text-charcoal-100 uppercase tracking-wide">
          {leftText}
        </Text>
        <Text className="text-sm font-dmsans text-charcoal-500">
          {rightText}
        </Text>
      </View>

      <View className="h-2 w-full overflow-hidden rounded-full bg-charcoal-800">
        <View
          className="h-full rounded-full bg-rose-500"
          style={{ width: progressWidth }}
        />
      </View>
    </View>
  );
};
