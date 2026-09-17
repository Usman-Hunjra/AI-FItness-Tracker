import React from "react";
import { Text, View } from "react-native";

export interface KeyMetrics {
  icon: React.ElementType;
  value: string | number;
  label: string;
}

export const MetricCard: React.FC<KeyMetrics> = ({
  icon: Icon,
  value,
  label,
}) => {
  return (
    <View className="bg-charcoal-900 border border-charcoal-800 p-4 flex-1 items-start justify-center rounded-2xl gap-3">
      <View className="w-10 h-10 rounded-full items-center justify-center bg-rose-500/15">
        <Icon size={18} color="#D63A63" />
      </View>
      <View>
        <Text className="text-xl font-dmsans-bold text-charcoal-50 leading-none">
          {value}
        </Text>
        <Text className="text-[11px] font-dmsans text-charcoal-500 uppercase tracking-wide mt-1">
          {label}
        </Text>
      </View>
    </View>
  );
};
