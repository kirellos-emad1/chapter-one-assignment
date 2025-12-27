import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/useTheme";
import { Stats } from "@/types/task";
import { FontAwesome5 } from "@expo/vector-icons";
import { Text, View } from "react-native";



export default function TaskManagerHeader({ stats }: { stats: Stats }) {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <View style={homeStyles.header}>
            <View style={homeStyles.titleContainer}>
                <View
                    style={[
                        homeStyles.iconContainer,
                        { backgroundColor: colors.primary },
                    ]}
                >
                    <FontAwesome5 name="tasks" size={28} color="#ffffff" />
                </View>

                <View style={homeStyles.titleTextContainer}>
                    <Text style={homeStyles.title}>Manage Your Tasks</Text>
                    <Text style={homeStyles.subtitle}>
                        {stats.completed} of {stats.total} completed
                    </Text>
                </View>
            </View>

            <View style={homeStyles.progressContainer}>
                <View style={homeStyles.progressBarContainer}>
                    <View style={homeStyles.progressBar}>
                        <View
                            style={[
                                homeStyles.progressFill,
                                {
                                    width: `${stats.completionRate}%`,
                                    backgroundColor: colors.success,
                                },
                            ]}
                        />
                    </View>
                    <Text style={homeStyles.progressText}>
                        {stats.completionRate}%
                    </Text>
                </View>
            </View>
        </View>
    );
}