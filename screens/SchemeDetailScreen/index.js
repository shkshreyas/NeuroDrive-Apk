import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import GeminiService from '../../services/GeminiService';

const SchemeDetailScreen = ({ navigation, route }) => {
    const { scheme } = route.params;
    const [aiExplanation, setAiExplanation] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const handleAskAI = async () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsLoading(true);

        try {
            const explanation = await GeminiService.explainScheme(scheme.name);
            setAiExplanation(explanation);
        } catch (error) {
            setAiExplanation("Sorry, AI explanation abhi available nahi hai. Please baad mein try karo.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSpeak = (text) => {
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

    const handleOpenWebsite = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        if (scheme.website) {
            Linking.openURL(scheme.website);
        }
    };

    return (
        <LinearGradient
            colors={[COLORS.background, '#0F1629', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Scheme Details</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <LinearGradient
                    colors={[`${scheme.color}30`, `${scheme.color}10`]}
                    style={styles.heroCard}
                >
                    <View style={[styles.iconContainer, { backgroundColor: `${scheme.color}40` }]}>
                        <Text style={styles.icon}>{scheme.icon}</Text>
                    </View>
                    <Text style={styles.schemeName}>{scheme.name}</Text>
                    <View style={[styles.badge, { backgroundColor: `${scheme.color}30` }]}>
                        <Text style={[styles.badgeText, { color: scheme.color }]}>{scheme.category}</Text>
                    </View>
                    <Text style={styles.schemeDescription}>{scheme.description}</Text>
                </LinearGradient>

                <GlassCard style={styles.section}>
                    <Text style={styles.sectionTitle}>📋 Overview</Text>
                    <Text style={styles.sectionText}>{scheme.overview}</Text>
                </GlassCard>

                <GlassCard style={styles.section}>
                    <Text style={styles.sectionTitle}>✅ Eligibility</Text>
                    {scheme.eligibility.map((item, index) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.listText}>{item}</Text>
                        </View>
                    ))}
                </GlassCard>

                <GlassCard style={styles.section}>
                    <Text style={styles.sectionTitle}>🎁 Benefits</Text>
                    {scheme.benefits.map((item, index) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.listText}>{item}</Text>
                        </View>
                    ))}
                </GlassCard>

                <TouchableOpacity
                    style={styles.aiButton}
                    onPress={handleAskAI}
                    disabled={isLoading}
                >
                    <LinearGradient
                        colors={COLORS.gradient.saffron}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.aiButtonGradient}
                    >
                        <Text style={styles.aiButtonIcon}>🤖</Text>
                        <Text style={styles.aiButtonText}>
                            {isLoading ? 'AI soch raha hai...' : 'AI se Simple Explanation Lo'}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>

                {aiExplanation && (
                    <GlassCard style={styles.aiExplanationCard}>
                        <View style={styles.aiHeader}>
                            <Text style={styles.aiTitle}>🤖 AI Explanation</Text>
                            <TouchableOpacity
                                onPress={() => handleSpeak(aiExplanation)}
                                style={styles.speakButton}
                            >
                                <Text style={styles.speakButtonText}>
                                    {isSpeaking ? '🔊 Stop' : '🔊 Sunao'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.aiText}>{aiExplanation}</Text>
                    </GlassCard>
                )}

                <TouchableOpacity style={styles.websiteButton} onPress={handleOpenWebsite}>
                    <View style={styles.websiteButtonContent}>
                        <Text style={styles.websiteIcon}>🌐</Text>
                        <View>
                            <Text style={styles.websiteButtonText}>Official Website</Text>
                            <Text style={styles.websiteUrl}>{scheme.website}</Text>
                        </View>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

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
        fontSize: FONTS.sizes.lg,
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
    heroCard: {
        padding: SPACING.xl,
        borderRadius: RADIUS.xxl,
        alignItems: 'center',
        marginBottom: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.md,
    },
    icon: {
        fontSize: 40,
    },
    schemeName: {
        fontSize: FONTS.sizes.xxl,
        fontWeight: '700',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.sm,
    },
    badge: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.full,
        marginBottom: SPACING.md,
    },
    badgeText: {
        fontSize: FONTS.sizes.sm,
        fontWeight: '600',
    },
    schemeDescription: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    section: {
        marginBottom: SPACING.lg,
        backgroundColor: COLORS.surfaceLight,
    },
    sectionTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    sectionText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    listItem: {
        flexDirection: 'row',
        marginBottom: SPACING.sm,
    },
    bullet: {
        fontSize: FONTS.sizes.md,
        color: COLORS.primary,
        marginRight: SPACING.sm,
        fontWeight: '700',
    },
    listText: {
        flex: 1,
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 22,
    },
    aiButton: {
        marginBottom: SPACING.lg,
        ...SHADOWS.medium,
    },
    aiButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.lg,
        borderRadius: RADIUS.lg,
    },
    aiButtonIcon: {
        fontSize: 24,
        marginRight: SPACING.sm,
    },
    aiButtonText: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
    },
    aiExplanationCard: {
        marginBottom: SPACING.lg,
        backgroundColor: `${COLORS.primary}10`,
        borderColor: `${COLORS.primary}30`,
    },
    aiHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    aiTitle: {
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
    aiText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    websiteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surfaceLight,
        padding: SPACING.lg,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    websiteButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    websiteIcon: {
        fontSize: 24,
        marginRight: SPACING.md,
    },
    websiteButtonText: {
        fontSize: FONTS.sizes.md,
        fontWeight: '600',
        color: COLORS.text,
    },
    websiteUrl: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    arrow: {
        fontSize: 18,
        color: COLORS.primary,
        fontWeight: '700',
    },
    bottomSpacing: {
        height: 100,
    },
});

export default SchemeDetailScreen;
