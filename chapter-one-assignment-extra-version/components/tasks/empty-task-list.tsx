import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function EmptyTaskList() {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);
    return (
        <View style={homeStyles.emptyContainer}>
            <View
                style={[
                    homeStyles.emptyIconContainer,
                    { backgroundColor: colors.primary + "20" },
                ]}
            >
                <Ionicons name="checkmark-done" size={48} color={colors.primary} />
            </View>
            <Text style={homeStyles.emptyText}>No tasks found!</Text>
            <Text style={homeStyles.emptySubtext}>
                Create your first task above and start being productive!
            </Text>
        </View>
    );
}