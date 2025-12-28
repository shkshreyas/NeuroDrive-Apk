import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import GeminiService from '../../services/GeminiService';

const WellnessScreen = ({ navigation }) => {
    const [selectedMood, setSelectedMood] = useState(null);
    const [aiResponse, setAiResponse] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const moods = [
        { id: 'happy', emoji: '😊', label: 'Happy', color: '#10B981' },
        { id: 'neutral', emoji: '😐', label: 'Okay', color: '#F59E0B' },
        { id: 'stressed', emoji: '😫', label: 'Stressed', color: '#EF4444' },
        { id: 'anxious', emoji: '😰', label: 'Anxious', color: '#8B5CF6' },
        { id: 'sad', emoji: '😢', label: 'Sad', color: '#3B82F6' },
        { id: 'motivated', emoji: '💪', label: 'Motivated', color: '#FF6B35' },
    ];

    const affirmations = [
        "Main apne aap mein complete hoon. 🌟",
        "Har din mujhe better version banata hai. 💪",
        "Meri mehnat zaroor rang layegi. 🎯",
        "Main challenges ka saamna kar sakta/sakti hoon. 🔥",
        "Mera potential limitless hai. ✨",
        "Today is a new opportunity. 🌈",
    ];

    const handleMoodSelect = async (mood) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setSelectedMood(mood);
        setIsLoading(true);
        setAiResponse(null);

        try {
            const response = await GeminiService.getWellnessSupport(mood.label);
            setAiResponse(response);
        } catch (error) {
            setAiResponse("Abhi response nahi mil paya, but yaad rakho - you're doing great! 💪");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSpeak = (text) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        if (isSpeaking) {
            Speech.stop();
            setIsSpeaking(false);
        } else {
            setIsSpeaking(true);
            Speech.speak(text, {
                language: 'hi-IN',
                pitch: 1.0,
                rate: 0.85,
                onDone: () => setIsSpeaking(false),
                onStopped: () => setIsSpeaking(false),
            });
        }
    };

    const handleSpeakAffirmation = () => {
        const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        handleSpeak(randomAffirmation);
    };

    const wellnessTips = [
        { icon: '🧘', title: 'Daily Meditation', desc: '10 minutes of mindfulness' },
        { icon: '💧', title: 'Stay Hydrated', desc: '8 glasses of water daily' },
        { icon: '🚶', title: 'Move Your Body', desc: '30 minutes of exercise' },
        { icon: '😴', title: 'Quality Sleep', desc: '7-8 hours every night' },
        { icon: '📱', title: 'Digital Detox', desc: '1 hour before bed' },
        { icon: '🙏', title: 'Gratitude Practice', desc: '3 things daily' },
    ];

    return (
        <LinearGradient
            colors={[COLORS.background, '#0A1628', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🧘 Wellness</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.introCard}>
                    <Text style={styles.introTitle}>Aaj Kaisa Feel Ho Raha Hai? 💭</Text>
                    <Text style={styles.introText}>
                        Apna mood select karo aur AI se personalized support lo. Remember,
                        it's okay to not be okay sometimes.
                    </Text>
                </GlassCard>

                <View style={styles.moodGrid}>
                    {moods.map((mood) => (
                        <TouchableOpacity
                            key={mood.id}
                            style={[
                                styles.moodCard,
                                selectedMood?.id === mood.id && { borderColor: mood.color, borderWidth: 2 },
                            ]}
                            onPress={() => handleMoodSelect(mood)}
                        >
                            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                            <Text style={styles.moodLabel}>{mood.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {isLoading && (
                    <GlassCard style={styles.loadingCard}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                        <Text style={styles.loadingText}>AI is listening to you... 💙</Text>
                    </GlassCard>
                )}

                {aiResponse && (
                    <GlassCard style={styles.responseCard}>
                        <View style={styles.responseHeader}>
                            <Text style={styles.responseTitle}>💙 AI Wellness Support</Text>
                            <TouchableOpacity
                                style={styles.speakButton}
                                onPress={() => handleSpeak(aiResponse)}
                            >
                                <Text style={styles.speakButtonText}>
                                    {isSpeaking ? '🔊 Stop' : '🔊 Listen'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.responseText}>{aiResponse}</Text>
                    </GlassCard>
                )}

                <TouchableOpacity
                    style={styles.affirmationButton}
                    onPress={handleSpeakAffirmation}
                >
                    <LinearGradient
                        colors={['#10B981', '#059669']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.affirmationGradient}
                    >
                        <Text style={styles.affirmationIcon}>✨</Text>
                        <View>
                            <Text style={styles.affirmationTitle}>Daily Affirmation</Text>
                            <Text style={styles.affirmationSubtitle}>Tap to hear a positive message</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>🌿 Wellness Tips</Text>
                <View style={styles.tipsGrid}>
                    {wellnessTips.map((tip, index) => (
                        <View key={index} style={styles.tipCard}>
                            <Text style={styles.tipIcon}>{tip.icon}</Text>
                            <Text style={styles.tipTitle}>{tip.title}</Text>
                            <Text style={styles.tipDesc}>{tip.desc}</Text>
                        </View>
                    ))}
                </View>

                <GlassCard style={styles.disclaimerCard}>
                    <Text style={styles.disclaimerTitle}>⚠️ Important Note</Text>
                    <Text style={styles.disclaimerText}>
                        This AI companion provides general wellness support. For serious mental health
                        concerns, please consult a professional. India helplines: iCall (9152987821),
                        Vandrevala Foundation (1860-2662-345).
                    </Text>
                </GlassCard>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    backButton: {
        padding: SPACING.sm,
    },
    backText: {
        fontSize: 24,
        color: COLORS.text,
    },
    headerTitle: {
        fontSize: FONTS.sizes.xl,
        fontWeight: '700',
        color: COLORS.text,
    },
    placeholder: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: SPACING.lg,
    },
    introCard: {
        marginBottom: SPACING.xl,
        backgroundColor: `${COLORS.success}10`,
        borderColor: `${COLORS.success}30`,
    },
    introTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    introText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 22,
    },
    moodGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    moodCard: {
        width: '31%',
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        alignItems: 'center',
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    moodEmoji: {
        fontSize: 32,
        marginBottom: SPACING.xs,
    },
    moodLabel: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    loadingCard: {
        alignItems: 'center',
        padding: SPACING.xxl,
        marginBottom: SPACING.xl,
    },
    loadingText: {
        marginTop: SPACING.md,
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
    },
    responseCard: {
        marginBottom: SPACING.xl,
        backgroundColor: `${COLORS.primary}08`,
        borderColor: `${COLORS.primary}20`,
    },
    responseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    responseTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
    },
    speakButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.full,
    },
    speakButtonText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.text,
        fontWeight: '600',
    },
    responseText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    affirmationButton: {
        marginBottom: SPACING.xl,
        ...SHADOWS.medium,
    },
    affirmationGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.lg,
        borderRadius: RADIUS.xl,
    },
    affirmationIcon: {
        fontSize: 32,
        marginRight: SPACING.md,
    },
    affirmationTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
    },
    affirmationSubtitle: {
        fontSize: FONTS.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
    },
    sectionTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    tipsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    tipCard: {
        width: '48%',
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        alignItems: 'center',
    },
    tipIcon: {
        fontSize: 28,
        marginBottom: SPACING.xs,
    },
    tipTitle: {
        fontSize: FONTS.sizes.sm,
        fontWeight: '600',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: 4,
    },
    tipDesc: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.textMuted,
        textAlign: 'center',
    },
    disclaimerCard: {
        backgroundColor: `${COLORS.warning}10`,
        borderColor: `${COLORS.warning}30`,
    },
    disclaimerTitle: {
        fontSize: FONTS.sizes.md,
        fontWeight: '700',
        color: COLORS.warning,
        marginBottom: SPACING.sm,
    },
    disclaimerText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    bottomSpacing: {
        height: 100,
    },
});

export default WellnessScreen;
