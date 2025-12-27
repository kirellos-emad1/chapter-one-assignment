import OnboardingScreen, { useOnboarding } from "@/components/onboarding/onboarding-screen";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { TasksProvider } from "@/hooks/useTasks";
import { ThemeProvider } from "@/hooks/useTheme";
import { Stack } from "expo-router";
import { View } from "react-native";

function RootLayoutContent() {
  const { hasSeenOnboarding, isLoading, completeOnboarding } = useOnboarding();

  if (isLoading) {
    return (
      <View style={{ flex: 1 }}>
        <LoadingSpinner />
      </View>
    );
  }

  if (!hasSeenOnboarding) {
    return <OnboardingScreen onComplete={completeOnboarding} />;
  }

  return (
    <TasksProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </TasksProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}