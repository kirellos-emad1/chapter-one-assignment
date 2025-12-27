import { StyleSheet } from "react-native";

export const createButtonStyles = () => {
    return StyleSheet.create({
        button: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
        },
        iconButton: {
            aspectRatio: 1,
            paddingHorizontal: 0,
        },
        fullWidth: {
            width: "100%",
        },
        disabled: {
            opacity: 0.5,
        },
        pressed: {
            opacity: 0.9,
        },
        linkButton: {
            paddingHorizontal: 0,
            paddingVertical: 0,
        },
        content: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
        },
        text: {
            fontWeight: "600",
        },
        linkText: {
            textDecorationLine: "underline",
        },
        iconLeft: {
            marginRight: 8,
        },
        iconRight: {
            marginLeft: 8,
        },
    });
};
