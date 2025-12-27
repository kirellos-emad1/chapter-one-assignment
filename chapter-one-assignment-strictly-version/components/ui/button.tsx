import { createButtonStyles } from "@/assets/styles/button.styles";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
    ActivityIndicator,
    Animated,
    Pressable,
    Text,
    View,
} from "react-native";

export type ButtonVariant = "default" | "secondary" | "destructive" | "ghost" | "link" | "outline";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children?: React.ReactNode;
    icon?: keyof typeof Ionicons.glyphMap;
    iconPosition?: "left" | "right";
    disabled?: boolean;
    loading?: boolean;
    onPress?: () => void;
    haptic?: boolean;
    fullWidth?: boolean;
    style?: object;
}

const Button: React.FC<ButtonProps> = ({
    variant = "default",
    size = "md",
    children,
    icon,
    iconPosition = "left",
    disabled = false,
    loading = false,
    onPress,
    haptic = true,
    fullWidth = false,
    style,
}) => {
    const styles = createButtonStyles();
    const scale = React.useRef(new Animated.Value(1)).current;

    const animatePressIn = () => {
        Animated.spring(scale, {
            toValue: 0.96,
            useNativeDriver: true,
        }).start();
    };

    const animatePressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    const handlePress = () => {
        if (disabled || loading) return;
        if (haptic) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPress?.();
    };

    const getVariantStyles = () => {
        switch (variant) {
            case "default":
                return {
                    backgroundColor: "#3b82f6",
                    borderColor: "#3b82f6",
                    textColor: "#ffffff",
                };
            case "secondary":
                return {
                    backgroundColor: "#e2e8f0",
                    borderColor: "#e2e8f0",
                    textColor: "#1e293b",
                };
            case "destructive":
                return {
                    backgroundColor: "#ef4444",
                    borderColor: "#ef4444",
                    textColor: "#ffffff",
                };
            case "ghost":
                return {
                    backgroundColor: "transparent",
                    borderColor: "transparent",
                    textColor: "#1e293b",
                };
            case "link":
                return {
                    backgroundColor: "transparent",
                    borderColor: "transparent",
                    textColor: "#3b82f6",
                };
            case "outline":
                return {
                    backgroundColor: "transparent",
                    borderColor: "#e2e8f0",
                    textColor: "#1e293b",
                };
            default:
                return {
                    backgroundColor: "#3b82f6",
                    borderColor: "#3b82f6",
                    textColor: "#ffffff",
                };
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case "sm":
                return {
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    fontSize: 14,
                    iconSize: 16,
                    borderRadius: 8,
                };
            case "md":
                return {
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    fontSize: 16,
                    iconSize: 20,
                    borderRadius: 12,
                };
            case "lg":
                return {
                    paddingHorizontal: 24,
                    paddingVertical: 16,
                    fontSize: 18,
                    iconSize: 24,
                    borderRadius: 16,
                };
            case "icon":
                return {
                    paddingHorizontal: 12,
                    paddingVertical: 12,
                    fontSize: 16,
                    iconSize: 20,
                    borderRadius: 12,
                };
            default:
                return {
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    fontSize: 16,
                    iconSize: 20,
                    borderRadius: 12,
                };
        }
    };

    const variantStyles = getVariantStyles();
    const sizeStyles = getSizeStyles();

    const buttonStyles = [
        styles.button,
        {
            backgroundColor: variantStyles.backgroundColor,
            borderColor: variantStyles.borderColor,
            borderWidth: variant === "outline" ? 2 : 0,
            paddingHorizontal: sizeStyles.paddingHorizontal,
            paddingVertical: sizeStyles.paddingVertical,
            borderRadius: sizeStyles.borderRadius,
        },
        size === "icon" && styles.iconButton,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        variant === "link" && styles.linkButton,
        style,
    ];

    const textStyles = [
        styles.text,
        {
            color: variantStyles.textColor,
            fontSize: sizeStyles.fontSize,
        },
        variant === "link" && styles.linkText,
    ];

    const iconColor = variantStyles.textColor;
    const iconSize = sizeStyles.iconSize;

    const renderContent = () => {
        if (loading) {
            return (
                <ActivityIndicator
                    size="small"
                    color={variantStyles.textColor}
                />
            );
        }

        if (size === "icon" && icon) {
            return <Ionicons name={icon} size={iconSize} color={iconColor} />;
        }

        return (
            <View style={styles.content}>
                {icon && iconPosition === "left" && (
                    <Ionicons
                        name={icon}
                        size={iconSize}
                        color={iconColor}
                        style={styles.iconLeft}
                    />
                )}
                {typeof children === "string" ? (
                    <Text style={textStyles}>{children}</Text>
                ) : (
                    children
                )}
                {icon && iconPosition === "right" && (
                    <Ionicons
                        name={icon}
                        size={iconSize}
                        color={iconColor}
                        style={styles.iconRight}
                    />
                )}
            </View>
        );
    };

    return (
        <Pressable
            onPress={handlePress}
            onPressIn={animatePressIn}
            onPressOut={animatePressOut}
            disabled={disabled || loading}
        >
            {({ pressed }) => (
                <Animated.View
                    style={[
                        buttonStyles,
                        { transform: [{ scale }] },
                        pressed && !disabled && styles.pressed,
                        pressed && variant === "ghost" && { backgroundColor: "#e2e8f0" + "40" },
                        pressed && variant === "link" && { opacity: 0.7 },
                    ]}
                >
                    {renderContent()}
                </Animated.View>
            )}
        </Pressable>
    );
};

export default Button;
