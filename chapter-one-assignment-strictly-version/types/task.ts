export type Task = {
    id: number,
    description: string,
    isCompleted: boolean,
    createdAt: Date,
}

export type TaskItemProps = {
    task: Task,
    onToggleComplete: (id: Task['id']) => void;
    onDelete: (id: Task['id']) => void,
    onEditTask: (id: Task['id'], task: Task) => void,
    onSave: () => void;
    onCancel: () => void;
    isEditing: boolean;
    editText: string;
    onEditTextChange: (text: string) => void;

}

export type AddTaskProps = {
    onAddTask: (description: string) => void;
};


export type Stats = {
    total: number;
    completed: number;
    completionRate: number;
};