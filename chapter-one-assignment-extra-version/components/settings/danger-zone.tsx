import { createSettingsStyles } from "@/assets/styles/settings.styles";
import Button from "@/components/ui/button";
import useTasks from "@/hooks/useTasks";
import useTheme from "@/hooks/useTheme";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Alert, Text, View } from "react-native";


export default function DangerZone() {
    const { colors, isDarkMode } = useTheme();
    const { clearCompleted, clearAll, tasks } = useTasks();
    const styles = createSettingsStyles(colors);

    const completedCount = tasks.filter((task) => task.isCompleted).length;

    const handleClearCompleted = () => {
        if (completedCount === 0) {
            Alert.alert("No Completed Tasks", "There are no completed tasks to clear.");
            return;
        }

        Alert.alert(
            "Clear Completed Tasks",
            `Are you sure you want to delete ${completedCount} completed task${completedCount > 1 ? "s" : ""}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Clear",
                    style: "destructive",
                    onPress: clearCompleted,
                },
            ]
        );
    };

    const handleClearAll = () => {
        if (tasks.length === 0) {
            Alert.alert("No Tasks", "There are no tasks to clear.");
            return;
        }

        Alert.alert(
            "Clear All Tasks",
            `Are you sure you want to delete all ${tasks.length} task${tasks.length > 1 ? "s" : ""}? This action cannot be undone.`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete All",
                    style: "destructive",
                    onPress: clearAll,
                },
            ]
        );
    };

    return (
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={styles.sectionTitleDanger}>Danger Zone</Text>

            <View style={styles.actionButton}>
                <View style={styles.actionLeft}>
                    <View
                        style={[
                            styles.actionIcon,
                            { backgroundColor: colors.warning + "20" },
                        ]}
                    >
                        <AntDesign name="clear" size={20} color={isDarkMode ? "#fff" : "#000"} />
                    </View>
                    <Text style={styles.actionText}>Clear Completed</Text>
                </View>
                <Button
                    variant="outline"
                    size="sm"
                    onPress={handleClearCompleted}
                    style={{ borderRadius: 16 }}
                >
                    Clear
                </Button>
            </View>

            <View style={[styles.actionButton, { borderBottomWidth: 0 }]}>
                <View style={styles.actionLeft}>
                    <View
                        style={[
                            styles.actionIcon,
                            { backgroundColor: colors.danger + "20" },
                        ]}
                    >
                        <Ionicons name="trash" size={18} color={isDarkMode ? "#fff" : "#000"} />

                    </View>
                    <Text style={styles.actionTextDanger}>Delete All Tasks</Text>
                </View>
                <Button
                    variant="destructive"
                    size="sm"
                    onPress={handleClearAll}
                    style={{ borderRadius: 16 }}
                >
                    Delete
                </Button>
            </View>
        </View>
    );
}
