import { createSettingsStyles } from "@/assets/styles/settings.styles";
import useTasks from "@/hooks/useTasks";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

const ProgressStats = () => {
    const { colors } = useTheme();
    const { stats } = useTasks();
    const settingsStyles = createSettingsStyles(colors);

    const totalTasks = stats.total;
    const completedTasks = stats.completed;
    const activeTasks = totalTasks - completedTasks;

    return (
        <View style={[settingsStyles.section, { backgroundColor: colors.surface }]}>
            <Text style={settingsStyles.sectionTitle}>Progress Stats</Text>

            <View style={settingsStyles.statsContainer}>
                <View
                    style={[
                        settingsStyles.statCard,
                        {
                            backgroundColor: colors.bg,
                            borderLeftColor: colors.primary,
                        },
                    ]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <View
                            style={[
                                settingsStyles.statIcon,
                                { backgroundColor: colors.primary },
                            ]}
                        >
                            <Ionicons name="list" size={20} color="#fff" />
                        </View>
                    </View>

                    <View>
                        <Text style={settingsStyles.statNumber}>{totalTasks}</Text>
                        <Text style={settingsStyles.statLabel}>Total Tasks</Text>
                    </View>
                </View>

                {/* COMPLETED TASKS */}
                <View
                    style={[
                        settingsStyles.statCard,
                        {
                            backgroundColor: colors.bg,
                            borderLeftColor: colors.success,
                        },
                    ]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <View
                            style={[
                                settingsStyles.statIcon,
                                { backgroundColor: colors.success },
                            ]}
                        >
                            <Ionicons name="checkmark-circle" size={20} color="#fff" />
                        </View>
                    </View>

                    <View>
                        <Text style={settingsStyles.statNumber}>{completedTasks}</Text>
                        <Text style={settingsStyles.statLabel}>Completed</Text>
                    </View>
                </View>

                {/* ACTIVE TASKS */}
                <View
                    style={[
                        settingsStyles.statCard,
                        {
                            backgroundColor: colors.bg,
                            borderLeftColor: colors.warning,
                        },
                    ]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <View
                            style={[
                                settingsStyles.statIcon,
                                { backgroundColor: colors.warning },
                            ]}
                        >
                            <Ionicons name="time" size={20} color="#fff" />
                        </View>
                    </View>

                    <View>
                        <Text style={settingsStyles.statNumber}>{activeTasks}</Text>
                        <Text style={settingsStyles.statLabel}>Active</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ProgressStats;
