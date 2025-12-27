import { createHomeStyles } from "@/assets/styles/home.styles";
import Button from "@/components/ui/button";
import useTheme from "@/hooks/useTheme";
import { TaskItemProps } from "@/types/task";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRef } from "react";
import {
    Alert,
    Animated,
    Keyboard,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";


export default function TaskItem({
    task,
    onToggleComplete,
    onDelete,
    onEditTask,
    onSave,
    onCancel,
    isEditing,
    editText,
    onEditTextChange,
}: TaskItemProps) {
    const { colors } = useTheme();
    const styles = createHomeStyles(colors);

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const checkboxScale = useRef(new Animated.Value(1)).current;

    const animatePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.98,
            useNativeDriver: true,
        }).start();
    };

    const animatePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    const animateCheckbox = () => {
        Animated.sequence([
            Animated.timing(checkboxScale, {
                toValue: 1.3,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.spring(checkboxScale, {
                toValue: 1,
                friction: 3,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handleToggle = () => {
        if (!task.isCompleted) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        animateCheckbox();
        onToggleComplete(task.id);
    };

    const handleDelete = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

        Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: () => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    onDelete(task.id);
                },
            },
        ]);
    };

    const handleStartEdit = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onEditTask(task.id, task);
    };

    const handleSave = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onSave();
        Keyboard.dismiss();
    };

    const handleCancel = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onCancel();
    };

    return (
        <Animated.View
            style={[styles.todoItemWrapper, { transform: [{ scale: scaleAnim }] }]}
        >
            <View
                style={[
                    styles.todoItem,
                    { backgroundColor: colors.surface },
                    task.isCompleted && { opacity: 0.8 },
                ]}
            >
                <Pressable
                    style={styles.checkbox}
                    onPress={handleToggle}
                    onPressIn={animatePressIn}
                    onPressOut={animatePressOut}
                >
                    <Animated.View
                        style={[
                            styles.checkboxInner,
                            {
                                backgroundColor: task.isCompleted
                                    ? colors.success
                                    : "transparent",
                                borderColor: task.isCompleted
                                    ? colors.success
                                    : colors.border,
                                transform: [{ scale: checkboxScale }],
                            },
                        ]}
                    >
                        {task.isCompleted && (
                            <Ionicons name="checkmark" size={20} color="#ffffff" />
                        )}
                    </Animated.View>
                </Pressable>

                {isEditing ? (
                    <View style={styles.editContainer}>
                        <TextInput
                            style={styles.editInput}
                            value={editText}
                            onChangeText={onEditTextChange}
                            autoFocus
                            returnKeyType="done"
                            onSubmitEditing={handleSave}
                            maxLength={200}
                        />
                        <View style={styles.editButtons}>
                            <Button
                                variant="default"
                                size="sm"
                                icon="checkmark"
                                onPress={handleSave}
                                haptic={false}
                                style={{ backgroundColor: colors.success, borderRadius: 16 }}
                            >
                                Save
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                icon="close"
                                onPress={handleCancel}
                                haptic={false}
                                style={{ backgroundColor: colors.danger + '70', borderRadius: 16, }}
                            >
                                Cancel
                            </Button>
                        </View>
                    </View>
                ) : (
                    <View style={styles.todoTextContainer}>
                        <Text
                            style={[
                                styles.todoText,
                                task.isCompleted && {
                                    textDecorationLine: "line-through",
                                    color: colors.textMuted,
                                },
                            ]}
                        >
                            {task.description}
                        </Text>
                        <View style={styles.todoActions}>
                            <Button
                                variant="ghost"
                                size="icon"
                                icon="pencil"
                                onPress={handleStartEdit}
                                haptic={false}
                                style={{
                                    backgroundColor: colors.warning + "20",
                                    borderRadius: 50,
                                }}
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                icon="trash-outline"
                                onPress={handleDelete}
                                haptic={false}
                                style={{
                                    backgroundColor: colors.danger + "50",
                                    borderRadius: 50,
                                }}
                            />
                        </View>
                    </View>
                )}
            </View>
        </Animated.View>
    );
}