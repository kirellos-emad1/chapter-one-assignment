import { createHomeStyles } from "@/assets/styles/home.styles";
import Button from "@/components/ui/button";
import { AddTaskProps } from "@/types/task";
import React, { useState } from "react";
import {
    Keyboard,
    TextInput,
    View
} from "react-native";


const TaskInput: React.FC<AddTaskProps> = ({ onAddTask }) => {
    const [inputText, setInputText] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const homeStyles = createHomeStyles();

    const handleAddTask = () => {
        if (inputText.trim()) {
            onAddTask(inputText.trim());
            setInputText("");
            Keyboard.dismiss();
        }
    };

    const isButtonDisabled = !inputText.trim();

    return (
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                    style={[
                        homeStyles.input,
                        {
                            backgroundColor: "#fff",
                            borderColor: isFocused ? "#3b82f6" : "#e2e8f0",
                            color: "#1e293b",
                        },
                    ]}
                    placeholder="What needs to be done?"
                    placeholderTextColor="#64748b"
                    value={inputText}
                    onChangeText={setInputText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onSubmitEditing={handleAddTask}
                    returnKeyType="done"
                    maxLength={200}
                />
                <Button
                    variant="default"
                    size="icon"
                    icon="add"
                    onPress={handleAddTask}
                    disabled={isButtonDisabled}
                    style={homeStyles.addButton}
                />
            </View>
        </View>
    );
};


export default TaskInput;