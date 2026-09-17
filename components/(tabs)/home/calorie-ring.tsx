import { useAnimation } from "@/lib/hooks/useAnimation";
import React from "react";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface CalorieRingProps {
  intake: number;
  goal: number;
  size?: number;
  strokeWidth?: number;
}

export const CalorieRing: React.FC<CalorieRingProps> = ({
  intake,
  goal,
  size = 200,
  strokeWidth = 14,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const { progress, displayValue } = useAnimation(intake, goal);
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <View
      className="items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#1D1D21"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#D63A63"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>

      <View className="absolute items-center justify-center">
        <Text className="text-5xl font-dmsans-bold text-charcoal-50 -tracking-tight">
          {displayValue}%
        </Text>
        <View className="w-10 h-0.5 rounded bg-rose-500 my-2" />
        <Text className="text-xl font-dmsans-bold text-charcoal-50 tracking-wide">
          {intake.toLocaleString()}
        </Text>
        <Text className="text-sm font-dmsans text-charcoal-500 mt-0.5">
          / {goal.toLocaleString()} kcal
        </Text>
      </View>
    </View>
  );
};
