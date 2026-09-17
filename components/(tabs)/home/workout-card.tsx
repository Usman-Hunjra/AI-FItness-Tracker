import { Button } from "@/components/ui/button";
import { Link } from "expo-router";
import { ArrowRight, Clock, Dumbbell } from "lucide-react-native";
import React from "react";
import { Image, Text, View } from "react-native";

export interface Workout {
  id: string;
  title: string;
  image: number;
  duration: string;
  exercisesCount: number;
  day?: string;
}

const WorkoutCard = ({
  id,
  title,
  image,
  duration,
  exercisesCount,
}: Workout) => {
  return (
    <View className="w-full rounded-3xl bg-charcoal-900 border border-charcoal-800 overflow-hidden">
      <View className="w-full h-36 bg-charcoal-800">
        <Image source={image} className="w-full h-full" resizeMode="cover" />
      </View>

      <View className="p-5 gap-3">
        <Text
          className="text-xl font-dmsans-bold text-charcoal-50"
          numberOfLines={2}
        >
          {title}
        </Text>

        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1.5">
            <Clock size={14} color="#8E8E96" />
            <Text className="text-xs font-dmsans text-charcoal-400">
              {duration}
            </Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <Dumbbell size={14} color="#8E8E96" />
            <Text className="text-xs font-dmsans text-charcoal-400 uppercase tracking-wide">
              {exercisesCount} exercises
            </Text>
          </View>
        </View>

        <Link
          href={{
            pathname: "/workouts/[id]",
            params: { id },
          }}
          asChild
        >
          <Button className="mt-1 bg-rose-500 rounded-xl flex-row items-center justify-center gap-2 active:bg-rose-600">
            <Text className="text-charcoal-50 font-dmsans-bold text-base">
              Start Now
            </Text>
            <ArrowRight size={16} color="#F5F5F6" />
          </Button>
        </Link>
      </View>
    </View>
  );
};

export default WorkoutCard;
