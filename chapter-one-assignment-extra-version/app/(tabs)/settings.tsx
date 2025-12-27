import { createSettingsStyles } from "@/assets/styles/settings.styles";
import DangerZone from "@/components/settings/danger-zone";
import Preferences from "@/components/settings/preferences";
import ProgressStats from "@/components/settings/progress-stats";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
    const { colors } = useTheme();
    const styles = createSettingsStyles(colors);

    return (
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
            <StatusBar style={colors.statusBarStyle} />
            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.titleContainer}>
                        <View
                            style={[
                                styles.iconContainer,
                                { backgroundColor: colors.primary },
                            ]}
                        >
                            <Ionicons name="settings" size={28} color="#ffffff" />
                        </View>
                        <Text style={styles.title}>Settings</Text>
                    </View>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <ProgressStats />
                    <Preferences />
                    <DangerZone />
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}