import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { APP_NAME, HARDWARE_PLATFORMS, USER_ROLES } from '../../constants';
import StorageService from '../../services/StorageService';

const { width } = Dimensions.get('window');

const SLIDES = [
    {
        id: 1,
        emoji: '🧠',
        title: 'Welcome to NeuroDrive',
        subtitle: 'Self-Healing Edge AI',
        description: 'Experience next-generation vehicle diagnostics with on-edge AI that detects faults in 38ms - 89% faster than cloud-based solutions.',
    },
    {
        id: 2,
        emoji: '🔍',
        title: 'Intelligent Diagnostics',
        subtitle: '92% Fault Isolation Accuracy',
        description: 'Hybrid neuro-symbolic AI combines neural network pattern recognition with explainable rule-based reasoning for ASIL-B compliance.',
    },
    {
        id: 3,
        emoji: '🔧',
        title: 'Self-Healing Technology',
        subtitle: '88% Autonomous Recovery',
        description: 'Auto-recalibration, virtual sensor fusion, and safe-mode binding - all without human intervention or cloud dependency.',
    },
    {
        id: 4,
        emoji: '📡',
        title: 'Real-Time Monitoring',
        subtitle: 'Live Sensor Data',
        description: 'Monitor your entire fleet in real-time with live sensor data, ECU status, and CAN bus message streaming.',
    },
];

const OnboardingScreen = ({ navigation }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [step, setStep] = useState('slides');
    const [name, setName] = useState('');
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedPlatform, setSelectedPlatform] = useState('ti-tda4vm');
    const scrollRef = useRef(null);
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const handleNext = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        if (currentSlide < SLIDES.length - 1) {
            scrollRef.current?.scrollTo({ x: (currentSlide + 1) * width, animated: true });
            setCurrentSlide(currentSlide + 1);
        } else {
            animateTransition('profile');
        }
    };

    const handleSkip = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        animateTransition('profile');
    };

    const animateTransition = (nextStep) => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            setStep(nextStep);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }).start();
        });
    };

    const handleRoleSelect = (role) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setSelectedRole(role);
    };

    const handleComplete = async () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        const profile = {
            name: name.trim() || 'User',
            role: selectedRole,
            platform: selectedPlatform,
            createdAt: new Date().toISOString(),
        };

        await StorageService.saveUserProfile(profile);
        await StorageService.setOnboardingComplete(true);

        navigation.replace('Main');
    };

    const renderSlides = () => (
        <Animated.View style={[styles.slidesContainer, { opacity: fadeAnim }]}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                scrollEnabled={false}
                style={styles.scrollView}
            >
                {SLIDES.map((slide) => (
                    <View key={slide.id} style={styles.slide}>
                        <View style={styles.emojiContainer}>
                            <Text style={styles.emoji}>{slide.emoji}</Text>
                        </View>
                        <Text style={styles.slideTitle}>{slide.title}</Text>
                        <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
                        <Text style={styles.slideDescription}>{slide.description}</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.pagination}>
                {SLIDES.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentSlide === index && styles.activeDot,
                        ]}
                    />
                ))}
            </View>

            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <LinearGradient
                    colors={COLORS.gradient.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                >
                    <Text style={styles.nextButtonText}>
                        {currentSlide === SLIDES.length - 1 ? 'Get Started' : 'Next'}
                    </Text>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );

    const renderProfile = () => (
        <Animated.ScrollView
            style={[styles.profileContainer, { opacity: fadeAnim }]}
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.profileTitle}>Welcome to NeuroDrive</Text>
            <Text style={styles.profileSubtitle}>Configure your experience</Text>

            <View style={styles.inputSection}>
                <Text style={styles.label}>Your Name</Text>
                <TextInput
                    style={styles.textInput}
                    placeholder="Enter your name..."
                    placeholderTextColor={COLORS.textMuted}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                />
            </View>

            <View style={styles.inputSection}>
                <Text style={styles.label}>Your Role</Text>
                <View style={styles.roleGrid}>
                    {USER_ROLES.map((role) => (
                        <TouchableOpacity
                            key={role.id}
                            style={[
                                styles.roleCard,
                                selectedRole === role.id && styles.roleCardSelected,
                            ]}
                            onPress={() => handleRoleSelect(role.id)}
                        >
                            <Text style={styles.roleIcon}>{role.icon}</Text>
                            <Text style={styles.roleLabel}>{role.label}</Text>
                            <Text style={styles.roleDesc}>{role.description}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.inputSection}>
                <Text style={styles.label}>Target Platform</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {HARDWARE_PLATFORMS.map((platform) => (
                        <TouchableOpacity
                            key={platform.id}
                            style={[
                                styles.platformCard,
                                selectedPlatform === platform.id && { borderColor: platform.color },
                            ]}
                            onPress={() => {
                                Haptics.selectionAsync();
                                setSelectedPlatform(platform.id);
                            }}
                        >
                            <Text style={[styles.platformName, selectedPlatform === platform.id && { color: platform.color }]}>
                                {platform.name}
                            </Text>
                            <Text style={styles.platformTops}>{platform.tops}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <TouchableOpacity
                style={[styles.completeButton, !selectedRole && styles.buttonDisabled]}
                onPress={handleComplete}
                disabled={!selectedRole}
            >
                <LinearGradient
                    colors={selectedRole ? COLORS.gradient.accent : ['#333', '#333']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                >
                    <Text style={styles.completeButtonText}>Launch {APP_NAME} </Text>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.ScrollView>
    );

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            {step === 'slides' ? renderSlides() : renderProfile()}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    slidesContainer: { flex: 1, paddingTop: 60 },
    skipButton: { position: 'absolute', top: 50, right: 20, zIndex: 10, padding: SPACING.sm },
    skipText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.md, fontWeight: '500' },
    scrollView: { flex: 1 },
    slide: { width, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
    emojiContainer: {
        width: 120, height: 120, borderRadius: 60,
        backgroundColor: COLORS.glass,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: SPACING.xxl,
        borderWidth: 1, borderColor: COLORS.glassBorder,
    },
    emoji: { fontSize: 55 },
    slideTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.text, textAlign: 'center', marginBottom: SPACING.sm },
    slideSubtitle: { fontSize: FONTS.sizes.lg, color: COLORS.primary, textAlign: 'center', marginBottom: SPACING.md, fontWeight: '600' },
    slideDescription: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 24, paddingHorizontal: SPACING.lg },
    pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: SPACING.xl },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.surfaceLight, marginHorizontal: 4 },
    activeDot: { width: 24, backgroundColor: COLORS.primary },
    nextButton: { marginHorizontal: SPACING.xl, marginBottom: 40, ...SHADOWS.medium },
    gradientButton: { paddingVertical: SPACING.lg, borderRadius: RADIUS.lg, alignItems: 'center' },
    nextButtonText: { color: COLORS.background, fontSize: FONTS.sizes.lg, fontWeight: '700' },
    profileContainer: { flex: 1, padding: SPACING.xl, paddingTop: 60 },
    profileTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
    profileSubtitle: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, marginBottom: SPACING.xxl },
    inputSection: { marginBottom: SPACING.xl },
    label: { fontSize: FONTS.sizes.md, color: COLORS.text, fontWeight: '600', marginBottom: SPACING.md },
    textInput: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.lg, color: COLORS.text, fontSize: FONTS.sizes.md, borderWidth: 1, borderColor: COLORS.glassBorder },
    roleGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    roleCard: { width: '48%', backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.md, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
    roleCardSelected: { borderColor: COLORS.primary, backgroundColor: `${COLORS.primary}10` },
    roleIcon: { fontSize: 28, marginBottom: SPACING.sm },
    roleLabel: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.xs, textAlign: 'center' },
    roleDesc: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center' },
    platformCard: { backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: SPACING.md, marginRight: SPACING.sm, alignItems: 'center', borderWidth: 2, borderColor: COLORS.glassBorder, minWidth: 100 },
    platformName: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
    platformTops: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    completeButton: { marginTop: SPACING.lg, marginBottom: 40, ...SHADOWS.medium },
    buttonDisabled: { opacity: 0.6 },
    completeButtonText: { color: COLORS.background, fontSize: FONTS.sizes.lg, fontWeight: '700' },
});

export default OnboardingScreen;
