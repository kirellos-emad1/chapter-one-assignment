import { Stats, Task } from "@/types/task";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";

const TASKS_STORAGE_KEY = "Tasks";


type TasksContextType = {
    tasks: Task[];
    isLoading: boolean;
    addTask: (description: string) => void;
    toggleComplete: (id: number) => void;
    deleteTask: (id: number) => void;
    updateTask: (id: number, description: string) => void;
    clearCompleted: () => void;
    clearAll: () => void;
    stats: Stats;
};

const TasksContext = createContext<TasksContextType | undefined>(undefined);


export const TasksProvider = ({ children }: { children: ReactNode }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const loadTasks = async () => {
            try {
                const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
                if (storedTasks) {
                    const parsedTasks: Task[] = JSON.parse(storedTasks);
                    const tasksWithDates = parsedTasks.map((task) => ({
                        ...task,
                        createdAt: new Date(task.createdAt),
                    }));
                    setTasks(tasksWithDates);
                }
            } catch (error) {
                console.error("Error loading tasks from storage:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadTasks();
    }, []);

    const saveTasks = useCallback(async (tasksToSave: Task[]) => {
        try {
            await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasksToSave));
        } catch (error) {
            console.error("Error saving tasks to storage:", error);
        }
    }, []);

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
            saveTasks(updatedTasks);
        },
        [tasks, saveTasks]
    );

    const toggleComplete = useCallback(
        (id: number) => {
            const updatedTasks = tasks.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            );
            setTasks(updatedTasks);
            saveTasks(updatedTasks);
        },
        [tasks, saveTasks]
    );

    const deleteTask = useCallback(
        (id: number) => {
            const updatedTasks = tasks.filter((task) => task.id !== id);
            setTasks(updatedTasks);
            saveTasks(updatedTasks);
        },
        [tasks, saveTasks]
    );

    const updateTask = useCallback(
        (id: number, description: string) => {
            if (!description.trim()) return;

            const updatedTasks = tasks.map((task) =>
                task.id === id ? { ...task, description: description.trim() } : task
            );
            setTasks(updatedTasks);
            saveTasks(updatedTasks);
        },
        [tasks, saveTasks]
    );

    const clearCompleted = useCallback(() => {
        const updatedTasks = tasks.filter((task) => !task.isCompleted);
        setTasks(updatedTasks);
        saveTasks(updatedTasks);
    }, [tasks, saveTasks]);

    const clearAll = useCallback(() => {
        setTasks([]);
        saveTasks([]);
    }, [saveTasks]);

    const stats: Stats = {
        total: tasks.length,
        completed: tasks.filter((task) => task.isCompleted).length,
        completionRate: tasks.length > 0
            ? Math.round((tasks.filter((task) => task.isCompleted).length / tasks.length) * 100)
            : 0,
    };

    return (
        <TasksContext.Provider
            value={{
                tasks,
                isLoading,
                addTask,
                toggleComplete,
                deleteTask,
                updateTask,
                clearCompleted,
                clearAll,
                stats,
            }}
        >
            {children}
        </TasksContext.Provider>
    );
};


const useTasks = () => {
    const context = useContext(TasksContext);
    if (context === undefined) {
        throw new Error("useTasks must be used within a TasksProvider");
    }
    return context;
};

export default useTasks;
