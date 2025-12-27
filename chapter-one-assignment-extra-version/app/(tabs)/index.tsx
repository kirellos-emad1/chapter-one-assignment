import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyTaskList from "@/components/tasks/empty-task-list";
import TaskInput from "@/components/tasks/task-input";
import TaskItem from "@/components/tasks/task-item";
import TaskManagerHeader from "@/components/tasks/task-manager-header";
import LoadingSpinner from "@/components/ui/loading-spinner";
import useTasks from "@/hooks/useTasks";
import useTheme from "@/hooks/useTheme";
import { Task } from "@/types/task";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    View
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);
    const [editingId, setEditingId] = useState<Task["id"] | null>(null);
    const [editText, setEditText] = useState("");

    const { tasks, isLoading, addTask, toggleComplete, deleteTask, updateTask, stats } = useTasks();
    const handleEditTask = (id: Task["id"], task: Task) => {
        setEditingId(id);
        setEditText(task.description);
    };

    const handleSaveEdit = () => {
        if (editingId !== null && editText.trim()) {
            updateTask(editingId, editText.trim());
            setEditingId(null);
            setEditText("");
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditText("");
    };


    if (isLoading) {
        return (
            <LoadingSpinner />
        );
    }


    return (
        <>
            <View style={[homeStyles.container, { backgroundColor: colors.bg }]}>

                <StatusBar style={colors.statusBarStyle} />
                <SafeAreaView
                    style={[homeStyles.safeArea, { backgroundColor: colors.bg }]}
                >
                    <View style={homeStyles.header}>
                        <TaskManagerHeader stats={stats} />
                    </View>

                    <TaskInput onAddTask={addTask} />
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={{ flex: 1 }}
                        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
                    >

                        <FlatList
                            data={tasks}
                            renderItem={({ item }) => <TaskItem
                                task={item}
                                onToggleComplete={toggleComplete}
                                onDelete={deleteTask}
                                onEditTask={handleEditTask}
                                onSave={handleSaveEdit}
                                onCancel={handleCancelEdit}
                                isEditing={editingId === item.id}
                                editText={editText}
                                onEditTextChange={setEditText}
                            />}
                            keyExtractor={(item) => item.id.toString()}
                            style={homeStyles.todoList}
                            contentContainerStyle={[
                                homeStyles.todoListContent,
                                tasks.length === 0 && homeStyles.emptyListContainer,
                            ]}
                            ListEmptyComponent={() => <EmptyTaskList />}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"

                        />
                    </KeyboardAvoidingView>
                </SafeAreaView >
            </View >
        </>
    );
}