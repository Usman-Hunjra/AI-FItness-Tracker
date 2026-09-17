import { useWater } from "@/lib/hooks/useWater";
import { CheckCircle2, Droplets, GlassWater } from "lucide-react-native";
import React, { useRef } from "react";
import {
  Alert,
  Animated,
  Pressable,
  Text,
  View,
  type DimensionValue,
} from "react-native";

const QUICK_ADD_AMOUNTS = [150, 250, 500];

const toLitersLabel = (ml: number) => `${(ml / 1000).toFixed(1)}L`;

export const WaterTracker: React.FC = () => {
  const {
    totalMlToday,
    goalMl,
    percentage,
    todayLogs,
    loading,
    addWater,
    deleteLog,
  } = useWater();

  const progressScale = useRef(new Animated.Value(1)).current;
  const clampedPercentage = Math.max(0, Math.min(100, percentage));
  const progressWidth = `${clampedPercentage}%` as DimensionValue;
  const goalReached = clampedPercentage >= 100;

  const handleQuickAdd = (ml: number) => {
    addWater(ml);

    Animated.sequence([
      Animated.spring(progressScale, {
        toValue: 1.04,
        friction: 6,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.spring(progressScale, {
        toValue: 1,
        friction: 6,
        tension: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const confirmDelete = (id: string) => {
    Alert.alert("Delete water log?", "This entry will be removed.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteLog(id),
      },
    ]);
  };

  return (
    <View className="rounded-3xl p-5 mt-6 bg-charcoal-900 border border-charcoal-800">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <View className="w-9 h-9 rounded-full items-center justify-center bg-rose-500/15">
            <Droplets size={18} color="#D63A63" />
          </View>
          <Text className="font-dmsans-bold text-base text-charcoal-50">
            Hydration
          </Text>
        </View>
        {goalReached ? (
          <View className="flex-row items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15">
            <CheckCircle2 size={13} color="#22c55e" />
            <Text className="font-dmsans-bold text-[11px] text-emerald-400">
              Goal reached
            </Text>
          </View>
        ) : null}
      </View>

      <View className="mt-5 flex-row items-end gap-1.5">
        <Text className="font-dmsans-bold text-3xl text-charcoal-50 leading-none">
          {toLitersLabel(totalMlToday)}
        </Text>
        <Text className="font-dmsans text-base text-charcoal-500 leading-none mb-0.5">
          / {toLitersLabel(goalMl)} goal
        </Text>
      </View>

      <Animated.View
        className="h-2.5 rounded-full overflow-hidden mt-3 bg-charcoal-800"
        style={{ transform: [{ scale: progressScale }] }}
      >
        <View
          className="h-full rounded-full bg-rose-500"
          style={{ width: progressWidth }}
        />
      </Animated.View>

      <View className="flex-row gap-2 mt-4">
        {QUICK_ADD_AMOUNTS.map((ml) => (
          <Pressable
            key={ml}
            onPress={() => handleQuickAdd(ml)}
            className="flex-1 py-2.5 rounded-full border border-charcoal-700 items-center active:bg-rose-500 active:border-rose-500"
          >
            <Text className="font-dmsans-bold text-xs text-charcoal-100">
              +{ml}ml
            </Text>
          </Pressable>
        ))}
      </View>

      <View className="mt-5 gap-2">
        {loading ? (
          <Text className="font-dmsans text-xs text-charcoal-500">
            Loading water logs...
          </Text>
        ) : todayLogs.length === 0 ? (
          <View className="items-center py-4">
            <GlassWater size={22} color="#3A3A40" />
            <Text className="font-dmsans text-xs text-charcoal-500 mt-2">
              No water logged yet today
            </Text>
          </View>
        ) : (
          todayLogs.slice(0, 6).map((log) => (
            <Pressable
              key={log.id}
              onLongPress={() => confirmDelete(log.id)}
              delayLongPress={250}
              className="px-3.5 py-2.5 rounded-xl bg-charcoal-800/60 flex-row items-center justify-between active:bg-charcoal-800"
            >
              <View className="flex-row items-center gap-2">
                <Droplets size={13} color="#8E8E96" />
                <Text className="font-dmsans-bold text-sm text-charcoal-100">
                  {log.amount_ml}ml
                </Text>
              </View>
              <Text className="font-dmsans text-[11px] text-charcoal-500">
                Hold to delete
              </Text>
            </Pressable>
          ))
        )}
      </View>
    </View>
  );
};
