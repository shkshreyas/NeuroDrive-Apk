import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import GeminiService from '../../services/GeminiService';

const StartupHubScreen = ({ navigation }) => {
    const [ideaText, setIdeaText] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [pitch, setPitch] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isGeneratingPitch, setIsGeneratingPitch] = useState(false);
    const [activeTab, setActiveTab] = useState('validate');

    const handleValidateIdea = async () => {
        if (!ideaText.trim()) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsAnalyzing(true);
        setAnalysis(null);

        try {
            const result = await GeminiService.validateStartupIdea(ideaText);
            setAnalysis(result);
        } catch (error) {
            setAnalysis("Analysis mein error aa gaya. Please dobara try karo!");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleGeneratePitch = async () => {
        if (!ideaText.trim()) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsGeneratingPitch(true);
        setPitch(null);

        try {
            const result = await GeminiService.generatePitch(ideaText);
            setPitch(result);
        } catch (error) {
            setPitch("Pitch generation mein error aa gaya. Please dobara try karo!");
        } finally {
            setIsGeneratingPitch(false);
        }
    };

    const exampleIdeas = [
        "Local kirana stores ke liye quick delivery app",
        "Students ke liye affordable meal subscription",
        "Rural artisans ka global marketplace",
        "AI-powered exam preparation platform",
    ];

    return (
        <LinearGradient
            colors={[COLORS.background, '#0F1629', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🚀 Startup Hub</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.introCard}>
                    <Text style={styles.introTitle}>Apni Startup Idea Validate Karo! 💡</Text>
                    <Text style={styles.introText}>
                        AI se apne startup idea ka India-specific analysis lo, market fit samjho,
                        aur investor-ready pitch banao.
                    </Text>
                </GlassCard>

                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'validate' && styles.tabActive]}
                        onPress={() => {
                            Haptics.selectionAsync();
                            setActiveTab('validate');
                        }}
                    >
                        <Text style={[styles.tabText, activeTab === 'validate' && styles.tabTextActive]}>
                            🔍 Validate
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'pitch' && styles.tabActive]}
                        onPress={() => {
                            Haptics.selectionAsync();
                            setActiveTab('pitch');
                        }}
                    >
                        <Text style={[styles.tabText, activeTab === 'pitch' && styles.tabTextActive]}>
                            🎤 Pitch
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.inputSection}>
                    <Text style={styles.label}>Your Startup Idea</Text>
                    <TextInput
                        style={styles.textArea}
                        placeholder="Describe your startup idea in detail... (Hindi/English/Hinglish)"
                        placeholderTextColor={COLORS.textMuted}
                        value={ideaText}
                        onChangeText={setIdeaText}
                        multiline
                        numberOfLines={5}
                        textAlignVertical="top"
                    />
                </View>

                <Text style={styles.examplesTitle}>💭 Need Inspiration? Try these:</Text>
                <View style={styles.examplesContainer}>
                    {exampleIdeas.map((idea, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.exampleChip}
                            onPress={() => {
                                Haptics.selectionAsync();
                                setIdeaText(idea);
                            }}
                        >
                            <Text style={styles.exampleText}>{idea}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {activeTab === 'validate' ? (
                    <>
                        <TouchableOpacity
                            style={[styles.actionButton, !ideaText.trim() && styles.buttonDisabled]}
                            onPress={handleValidateIdea}
                            disabled={!ideaText.trim() || isAnalyzing}
                        >
                            <LinearGradient
                                colors={ideaText.trim() ? COLORS.gradient.saffron : ['#333', '#333']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.actionButtonGradient}
                            >
                                {isAnalyzing ? (
                                    <ActivityIndicator color={COLORS.text} />
                                ) : (
                                    <>
                                        <Text style={styles.actionButtonIcon}>🔍</Text>
                                        <Text style={styles.actionButtonText}>Validate My Idea</Text>
                                    </>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        {analysis && (
                            <GlassCard style={styles.resultCard}>
                                <Text style={styles.resultTitle}>📊 AI Analysis</Text>
                                <Text style={styles.resultText}>{analysis}</Text>
                            </GlassCard>
                        )}
                    </>
                ) : (
                    <>
                        <TouchableOpacity
                            style={[styles.actionButton, !ideaText.trim() && styles.buttonDisabled]}
                            onPress={handleGeneratePitch}
                            disabled={!ideaText.trim() || isGeneratingPitch}
                        >
                            <LinearGradient
                                colors={ideaText.trim() ? COLORS.gradient.green : ['#333', '#333']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.actionButtonGradient}
                            >
                                {isGeneratingPitch ? (
                                    <ActivityIndicator color={COLORS.text} />
                                ) : (
                                    <>
                                        <Text style={styles.actionButtonIcon}>🎤</Text>
                                        <Text style={styles.actionButtonText}>Generate Elevator Pitch</Text>
                                    </>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        {pitch && (
                            <GlassCard style={styles.resultCard}>
                                <Text style={styles.resultTitle}>🎤 Your Pitch</Text>
                                <Text style={styles.resultText}>{pitch}</Text>
                            </GlassCard>
                        )}
                    </>
                )}

                <GlassCard style={styles.tipsCard}>
                    <Text style={styles.tipsTitle}>💡 Startup Tips for India</Text>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipBullet}>•</Text>
                        <Text style={styles.tipText}>Start with a local problem you understand well</Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipBullet}>•</Text>
                        <Text style={styles.tipText}>Consider tier-2, tier-3 city opportunities</Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipBullet}>•</Text>
                        <Text style={styles.tipText}>Focus on unit economics from day one</Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Text style={styles.tipBullet}>•</Text>
                        <Text style={styles.tipText}>Register on Startup India for tax benefits</Text>
                    </View>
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
        backgroundColor: `${COLORS.primary}10`,
        borderColor: `${COLORS.primary}30`,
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
    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.xs,
        marginBottom: SPACING.xl,
    },
    tab: {
        flex: 1,
        paddingVertical: SPACING.md,
        alignItems: 'center',
        borderRadius: RADIUS.md,
    },
    tabActive: {
        backgroundColor: COLORS.surfaceLight,
    },
    tabText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    tabTextActive: {
        color: COLORS.text,
        fontWeight: '700',
    },
    inputSection: {
        marginBottom: SPACING.lg,
    },
    label: {
        fontSize: FONTS.sizes.md,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    textArea: {
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        color: COLORS.text,
        fontSize: FONTS.sizes.md,
        minHeight: 120,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    examplesTitle: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
    },
    examplesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: SPACING.xl,
    },
    exampleChip: {
        backgroundColor: COLORS.surface,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.full,
        marginRight: SPACING.sm,
        marginBottom: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    exampleText: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.textSecondary,
    },
    actionButton: {
        marginBottom: SPACING.xl,
        ...SHADOWS.medium,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    actionButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.lg,
        borderRadius: RADIUS.lg,
    },
    actionButtonIcon: {
        fontSize: 20,
        marginRight: SPACING.sm,
    },
    actionButtonText: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
    },
    resultCard: {
        marginBottom: SPACING.xl,
        backgroundColor: COLORS.surfaceLight,
    },
    resultTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    resultText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    tipsCard: {
        backgroundColor: `${COLORS.accent}10`,
        borderColor: `${COLORS.accent}30`,
    },
    tipsTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    tipItem: {
        flexDirection: 'row',
        marginBottom: SPACING.sm,
    },
    tipBullet: {
        fontSize: FONTS.sizes.md,
        color: COLORS.accent,
        marginRight: SPACING.sm,
        fontWeight: '700',
    },
    tipText: {
        flex: 1,
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    bottomSpacing: {
        height: 100,
    },
});

export default StartupHubScreen;
