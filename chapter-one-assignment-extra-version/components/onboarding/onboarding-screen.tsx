import { createOnboardingStyles } from "@/assets/styles/onboarding.styles";
import Button from "@/components/ui/button";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    Text,
    View,
    ViewToken
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ONBOARDING_KEY = "hasSeenOnboarding";
const { width } = Dimensions.get("window");

type OnboardingSlide = {
    id: string;
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    color: string;
};

type OnboardingScreenProps = {
    onComplete: () => void;
};

/**
 * splash screen that shows on first app launch.
 */

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
    const { colors } = useTheme();
    const styles = createOnboardingStyles(colors);
    const [currentSlide, setCurrentSlide] = useState(0);
    const flatListRef = useRef<FlatList>(null);

    const slides: OnboardingSlide[] = [
        {
            id: "1",
            icon: "checkmark-done-circle",
            title: "Welcome to Tasks!",
            description: "Your simple and beautiful task manager. Stay organized and get things done.",
            color: colors.primary,
        },
        {
            id: "2",
            icon: "add-circle",
            title: "Add Tasks Easily",
            description: "Quickly add new tasks with just a tap. Keep track of everything you need to do.",
            color: colors.success,
        },
        {
            id: "3",
            icon: "checkbox",
            title: "Track Your Progress",
            description: "Mark tasks as complete and watch your progress grow. Celebrate your achievements!",
            color: colors.warning,
        },
    ];

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: currentSlide + 1,
                animated: true,
            });
        }
    };

    const handlePrev = () => {
        if (currentSlide > 0) {
            flatListRef.current?.scrollToIndex({
                index: currentSlide - 1,
                animated: true,
            });
        }
    };

    const handleComplete = async () => {
        try {
            await AsyncStorage.setItem(ONBOARDING_KEY, "true");
            onComplete();
        } catch (error) {
            console.error("Error saving onboarding status:", error);
            onComplete();
        }
    };

    const onViewableItemsChanged = useRef(
        ({ viewableItems }: { viewableItems: ViewToken[] }) => {
            if (viewableItems.length > 0 && viewableItems[0].index !== null) {
                setCurrentSlide(viewableItems[0].index);
            }
        }
    ).current;

    const viewabilityConfig = useRef({
        viewAreaCoveragePercentThreshold: 50,
    }).current;

    const isFirstSlide = currentSlide === 0;
    const isLastSlide = currentSlide === slides.length - 1;

    const renderSlide = ({ item }: { item: OnboardingSlide }) => (
        <View style={[styles.content, { width }]}>
            <View
                style={[
                    styles.iconContainer,
                    { backgroundColor: item.color + "20" },
                ]}
            >
                <Ionicons name={item.icon} size={80} color={item.color} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Skip button */}
            <View style={styles.skipContainer}>
                {!isLastSlide && (
                    <Button variant="ghost" size="sm" onPress={handleComplete}>
                        Skip
                    </Button>
                )}
            </View>

            {/* Swipeable slides */}
            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderSlide}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
                bounces={false}
            />

            {/* Dots indicator */}
            <View style={styles.dotsContainer}>
                {slides.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            index === currentSlide
                                ? styles.dotActive
                                : styles.dotInactive,
                        ]}
                    />
                ))}
            </View>

            {/* Navigation buttons */}
            <View style={styles.buttonContainer}>
                <View style={{ flex: 1, marginRight: 12, opacity: isFirstSlide ? 0 : 1 }}>
                    <Button
                        variant="outline"
                        size="lg"
                        onPress={handlePrev}
                        icon="arrow-back"
                        iconPosition="left"
                        fullWidth
                        disabled={isFirstSlide}
                        style={{ borderRadius: 20 }}
                    >
                        Back
                    </Button>
                </View>

                <View style={{ flex: 1 }}>
                    <Button
                        variant="default"
                        size="lg"
                        onPress={isLastSlide ? handleComplete : handleNext}
                        icon={isLastSlide ? "checkmark" : "arrow-forward"}
                        iconPosition="right"
                        fullWidth
                        style={{ borderRadius: 20 }}
                    >
                        {isLastSlide ? "Get Started" : "Next"}
                    </Button>
                </View>
            </View>
        </SafeAreaView>
    );
}



export function useOnboarding() {
    const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkOnboarding = async () => {
            try {
                const value = await AsyncStorage.getItem(ONBOARDING_KEY);
                setHasSeenOnboarding(value === "true");
            } catch (error) {
                console.error("Error checking onboarding status:", error);
                setHasSeenOnboarding(true);
            } finally {
                setIsLoading(false);
            }
        };

        checkOnboarding();
    }, []);

    const completeOnboarding = () => {
        setHasSeenOnboarding(true);
    };

    return { hasSeenOnboarding, isLoading, completeOnboarding };
}
