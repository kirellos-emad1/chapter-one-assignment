import { createHomeStyles } from "@/assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function EmptyTaskList() {
    const homeStyles = createHomeStyles();
    return (
        <View style={homeStyles.emptyContainer}>
            <View
                style={[
                    homeStyles.emptyIconContainer,
                    { backgroundColor: "#3b82f6" + "20" },
                ]}
            >
                <Ionicons name="checkmark-done" size={48} color={"#3b82f6"} />
            </View>
            <Text style={homeStyles.emptyText}>No tasks found!</Text>
            <Text style={homeStyles.emptySubtext}>
                Create your first task above and start being productive!
            </Text>
        </View>
    );
}