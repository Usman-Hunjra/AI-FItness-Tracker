import { CalorieRing } from "@/components/(tabs)/home/calorie-ring";
import {
  MetricCard,
  type KeyMetrics,
} from "@/components/(tabs)/home/metric-card";
import { Progress } from "@/components/(tabs)/home/progress";
import { WaterTracker } from "@/components/(tabs)/home/water-tracker";
import WorkoutCard from "@/components/(tabs)/home/workout-card";
import { Button } from "@/components/ui/button";
import { useGreeting } from "@/lib/hooks/useGreeting";
import { usePedometer } from "@/lib/hooks/usePedometer";
import { useWater } from "@/lib/hooks/useWater";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchTodayMeals } from "@/store/slices/dailyMealSlice";
import { generateWorkoutPlan } from "@/store/slices/onboardingSlice";
import { fetchProfile } from "@/store/slices/profileSlice";
import { fetchRecentWorkoutLogs } from "@/store/slices/workoutLogSlice";
import type { WorkoutPlanDay } from "@/store/slices/workoutPlanSlice";
import { fetchActivePlans } from "@/store/slices/workoutPlanSlice";
import {
  getTodayDayNumber,
  pickWorkoutForDay,
  toDurationLabel,
  toExercisesCount,
  workouts,
} from "@/utils/workouts";
import { Link, useRouter } from "expo-router";
import {
  ArrowRight,
  Droplets,
  Flame,
  Footprints,
  Plus,
  Timer,
} from "lucide-react-native";
import React, { useEffect, useMemo, useRef } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatSteps = (steps: number): string => {
  if (steps >= 1000) return `${(steps / 1000).toFixed(1)}k`;
  return String(steps);
};

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const hasTriggeredPlanRetryRef = useRef(false);
  const [workoutType, setWorkoutType] = React.useState<"home" | "gym" | null>(
    null,
  );
  const { greeting, day } = useGreeting();
  const { data: profile } = useAppSelector((s) => s.profile);
  const { gymPlan, homePlan } = useAppSelector((s) => s.workoutPlan);
  const { planGenerationLoading } = useAppSelector((s) => s.onboarding);
  const { todayCalories, meals } = useAppSelector((s) => s.dailyMeal);
  const { logs } = useAppSelector((s) => s.workoutLog);

  const { steps, available: pedometerAvailable } = usePedometer();

  const fallbackWorkout =
    workouts.find((w) => w.day?.startsWith(day)) ?? workouts[0];
  const todayNumber = getTodayDayNumber();

  useEffect(() => {
    dispatch(fetchActivePlans());
    dispatch(fetchTodayMeals());
    dispatch(fetchRecentWorkoutLogs(7));
    if (!profile) dispatch(fetchProfile());
  }, [dispatch]);

  const calorieGoal = profile?.daily_calorie_target ?? 2000;
  const waterGoalLiters = profile?.daily_water_goal_liters ?? 2;
  const { todayLogs } = useWater();

  const todayActiveMinutes = useMemo(() => {
    const todayIso = new Date().toISOString().split("T")[0];
    return logs
      .filter((log) => log.completed_at.startsWith(todayIso))
      .reduce((sum, log) => sum + log.duration_minutes, 0);
  }, [logs]);

  const macroCalories = useMemo(() => {
    if (meals.length === 0) return todayCalories;
    return meals.reduce(
      (sum, meal) => sum + Number(meal.total_calories ?? 0),
      0,
    );
  }, [meals, todayCalories]);

  const stepsDisplay = pedometerAvailable ? formatSteps(steps) : "--";

  const macros = useMemo(() => {
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    meals.forEach((meal) => {
      meal.food_items?.forEach((item) => {
        protein += Number(item.protein_grams ?? 0);
        carbs += Number(item.carbs_grams ?? 0);
        fat += Number(item.fat_grams ?? 0);
      });
    });
    return { protein, carbs, fat };
  }, [meals]);

  const waterIntake = useMemo(() => {
    return todayLogs.reduce((sum, log) => sum + log.amount_ml, 0);
  }, [todayLogs]);

  const macroGoals = useMemo(
    () => ({
      carbs: Math.round((calorieGoal * 0.5) / 4),
      protein: Math.round((calorieGoal * 0.25) / 4),
      fat: Math.round((calorieGoal * 0.25) / 9),
    }),
    [calorieGoal],
  );

  const nutritionStats = [
    {
      label: "Carbs",
      intake: Math.round(macros.carbs),
      goal: macroGoals.carbs,
    },
    {
      label: "Protein",
      intake: Math.round(macros.protein),
      goal: macroGoals.protein,
    },
    {
      label: "Fats",
      intake: Math.round(macros.fat),
      goal: macroGoals.fat,
    },
  ];

  const keyMetrics: KeyMetrics[] = [
    {
      icon: Flame,
      value: macroCalories > 0 ? macroCalories.toLocaleString() : "0",
      label: "KCAL",
    },
    {
      icon: Droplets,
      value: `${(waterIntake / 1000).toFixed(2)}L/${waterGoalLiters.toFixed(1)}L`,
      label: "WATER",
    },
    {
      icon: Footprints,
      value: stepsDisplay,
      label: "STEPS",
    },
    {
      icon: Timer,
      value: todayActiveMinutes > 0 ? `${todayActiveMinutes}` : "0",
      label: "MINS",
    },
  ];

  useEffect(() => {
    setWorkoutType((current) => {
      if (current === "home" && homePlan) return current;
      if (current === "gym" && gymPlan) return current;
      if (homePlan) return "home";
      if (gymPlan) return "gym";
      return null;
    });
  }, [homePlan, gymPlan]);

  useEffect(() => {
    if (hasTriggeredPlanRetryRef.current) {
      return;
    }

    if (planGenerationLoading) {
      return;
    }

    if (!profile?.onboarding_completed) {
      return;
    }

    if (homePlan || gymPlan) {
      return;
    }

    hasTriggeredPlanRetryRef.current = true;

    void dispatch(
      generateWorkoutPlan({
        id: profile.id,
        primary_goal: profile.primary_goal,
        activity_level: profile.activity_level,
        preferred_workout_type: profile.preferred_workout_type,
        workout_duration: profile.workout_duration,
        workout_days_per_week: profile.workout_days_per_week,
        age: profile.age,
        gender: profile.gender,
        current_weight: profile.current_weight,
        weight_unit: profile.weight_unit,
        height: profile.height,
        height_unit: profile.height_unit,
      }),
    ).finally(() => {
      // Refresh plans after retry attempt resolves.
      void dispatch(fetchActivePlans());
    });
  }, [
    dispatch,
    gymPlan,
    homePlan,
    planGenerationLoading,
    profile?.activity_level,
    profile?.age,
    profile?.current_weight,
    profile?.gender,
    profile?.height,
    profile?.height_unit,
    profile?.id,
    profile?.onboarding_completed,
    profile?.preferred_workout_type,
    profile?.primary_goal,
    profile?.weight_unit,
    profile?.workout_days_per_week,
    profile?.workout_duration,
  ]);

  const todayWorkout: WorkoutPlanDay | null = (() => {
    if (workoutType === "home") {
      return (
        pickWorkoutForDay(homePlan?.workout_plan_days, todayNumber) ?? null
      );
    }
    if (workoutType === "gym") {
      return pickWorkoutForDay(gymPlan?.workout_plan_days, todayNumber) ?? null;
    }
    return (
      pickWorkoutForDay(homePlan?.workout_plan_days, todayNumber) ??
      pickWorkoutForDay(gymPlan?.workout_plan_days, todayNumber) ??
      homePlan?.workout_plan_days?.[0] ??
      gymPlan?.workout_plan_days?.[0] ??
      null
    );
  })();

  const isRestDay =
    todayWorkout &&
    "is_rest_day" in todayWorkout &&
    todayWorkout.is_rest_day === true;

  const workoutCardData =
    todayWorkout && !isRestDay
      ? {
          id: todayWorkout.id,
          title:
            "title" in todayWorkout
              ? (todayWorkout.title ?? "Today's Workout")
              : "Today's Workout",
          image: fallbackWorkout.image,
          duration: toDurationLabel(todayWorkout as WorkoutPlanDay, ""),
          exercisesCount: toExercisesCount(todayWorkout as WorkoutPlanDay, 0),
        }
      : null;

  return (
    <SafeAreaView className="flex-1 bg-charcoal-950">
      {/* Header */}
      <View className="px-4 flex-row items-center justify-between">
        <View>
          <Text className="text-base font-dmsans text-charcoal-400">
            {greeting}
          </Text>
          <Text className="text-2xl font-dmsans-bold text-charcoal-50">
            {profile?.full_name || "User"}
          </Text>
        </View>
        <Button
          variant="ghost"
          size="icon"
          onPress={() => router.push("/scan")}
          className="mt-0"
        >
          <Plus color="#F5F5F6" size={24} />
        </Button>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Calorie ring */}
        <View className="px-4 mt-8 items-center justify-center">
          <CalorieRing goal={calorieGoal} intake={macroCalories} size={255} />
        </View>

        <View className="px-6 my-6">
          {nutritionStats.map((stat, idx) => (
            <View className="mb-4" key={idx}>
              <Progress
                goal={stat.goal}
                intake={stat.intake}
                leftText={stat.label}
                rightText={stat.intake + " / " + stat.goal + "g"}
              />
            </View>
          ))}
        </View>

        {/* Metric cards — 2x2 grid */}
        <View className="px-6 flex-row flex-wrap gap-4">
          {keyMetrics.map((metric, index) => (
            <View key={index} style={{ width: "47%" }}>
              <MetricCard
                icon={metric.icon}
                value={metric.value}
                label={metric.label}
              />
            </View>
          ))}
        </View>

        <View className="px-6">
          <WaterTracker />
        </View>

        {/* Divider */}
        <View className="self-center my-8 w-32 h-0.5 rounded-full bg-charcoal-700" />

        <View className="px-4 mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-dmsans-bold leading-none text-charcoal-50">
              Today&apos;s Workout
            </Text>
            <Text className="text-sm font-dmsans mt-0.5 text-charcoal-400">
              {day}
            </Text>
          </View>
          <Link href={"/workouts"} asChild>
            <Button variant="ghost" size="sm" className="mt-0">
              <View className="flex-row items-center gap-1">
                <Text className="font-dmsans text-rose-400">Show All</Text>
                <ArrowRight size={20} color="#E35F82" strokeWidth={1.5} />
              </View>
            </Button>
          </Link>
        </View>

        <View className="px-4">
          {isRestDay ? (
            <View className="w-full h-40 border-2 rounded-2xl items-center justify-center border-charcoal-700 bg-charcoal-900">
              <Text className="font-dmsans text-lg text-charcoal-300">
                Rest Day
              </Text>
              <Text className="font-dmsans text-sm mt-1 text-charcoal-500">
                Recovery is part of the plan.
              </Text>
            </View>
          ) : workoutCardData ? (
            <WorkoutCard
              id={workoutCardData.id}
              title={workoutCardData.title}
              image={workoutCardData.image}
              duration={workoutCardData.duration}
              exercisesCount={workoutCardData.exercisesCount}
            />
          ) : (
            <View className="w-full h-40 border-2 rounded-2xl items-center justify-center border-charcoal-700 bg-charcoal-900">
              <Text className="font-dmsans text-sm text-charcoal-400">
                No workout scheduled for today.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
