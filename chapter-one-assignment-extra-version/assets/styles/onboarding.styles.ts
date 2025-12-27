import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createOnboardingStyles = (colors: ColorScheme) => {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.bg,
        },
        skipContainer: {
            alignItems: "flex-end",
            paddingHorizontal: 24,
            paddingTop: 16,
            height: 50,
        },
        content: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 40,
        },
        iconContainer: {
            width: 160,
            height: 160,
            borderRadius: 80,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
        },
        title: {
            fontSize: 28,
            fontWeight: "700",
            textAlign: "center",
            marginBottom: 16,
            color: colors.text,
        },
        description: {
            fontSize: 17,
            textAlign: "center",
            lineHeight: 26,
            color: colors.textMuted,
        },
        dotsContainer: {
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 40,
        },
        dot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            marginHorizontal: 6,
        },
        dotActive: {
            backgroundColor: colors.primary,
        },
        dotInactive: {
            backgroundColor: colors.border,
        },
        buttonContainer: {
            flexDirection: "row",
            paddingHorizontal: 24,
        },
    });
};
