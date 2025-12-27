import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyTaskList from "@/components/tasks/empty-task-list";
import TaskInput from "@/components/tasks/task-input";
import TaskItem from "@/components/tasks/task-item";
import TaskManagerHeader from "@/components/tasks/task-manager-header";
import { Stats, Task } from "@/types/task";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const HomeScreen = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [editingId, setEditingId] = useState<Task["id"] | null>(null);
    const [editText, setEditText] = useState("");

    const homeStyles = createHomeStyles();

    const addTask = useCallback(
        (description: string) => {
            if (!description.trim()) return;

            const newTask: Task = {
                id: Date.now(),
                description: description.trim(),
                isCompleted: false,
                createdAt: new Date(),
            };

            const updatedTasks = [...tasks, newTask];
            setTasks(updatedTasks);
        },
        [tasks]
    );

    const toggleComplete = useCallback(
        (id: number) => {
            const updatedTasks = tasks.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            );
            setTasks(updatedTasks);
        },
        [tasks]
    );
    const deleteTask = useCallback(
        (id: number) => {
            const updatedTasks = tasks.filter((task) => task.id !== id);
            setTasks(updatedTasks);
        },
        [tasks]
    );

    const updateTask = useCallback(
        (id: number, description: string) => {
            if (!description.trim()) return;

            const updatedTasks = tasks.map((task) =>
                task.id === id ? { ...task, description: description.trim() } : task
            );
            setTasks(updatedTasks);
        },
        [tasks]
    );

    const stats: Stats = {
        total: tasks.length,
        completed: tasks.filter((task) => task.isCompleted).length,
        completionRate: tasks.length > 0
            ? Math.round((tasks.filter((task) => task.isCompleted).length / tasks.length) * 100)
            : 0,
    };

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

    return (
        <>

            <View style={[homeStyles.container, { backgroundColor: "#f8fafc" }]}>

                <StatusBar style={"dark"} />
                <SafeAreaView
                    style={[homeStyles.safeArea, { backgroundColor: "#f8fafc" }]}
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
                            renderItem={({ item }) => (
                                <TaskItem
                                    task={item}
                                    onToggleComplete={toggleComplete}
                                    onDelete={deleteTask}
                                    onEditTask={handleEditTask}
                                    onSave={handleSaveEdit}
                                    onCancel={handleCancelEdit}
                                    isEditing={editingId === item.id}
                                    editText={editText}
                                    onEditTextChange={setEditText}
                                />
                            )}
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
    )
}

export default HomeScreen;