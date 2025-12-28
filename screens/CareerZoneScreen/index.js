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

const CareerZoneScreen = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('resume');
    const [resumeText, setResumeText] = useState('');
    const [profileText, setProfileText] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [careerPath, setCareerPath] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleAnalyzeResume = async () => {
        if (!resumeText.trim()) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsLoading(true);
        setAnalysis(null);

        try {
            const result = await GeminiService.analyzeResume(resumeText);
            setAnalysis(result);
        } catch (error) {
            setAnalysis("Analysis mein error aa gaya. Please dobara try karo!");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGetCareerPath = async () => {
        if (!profileText.trim()) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsLoading(true);
        setCareerPath(null);

        try {
            const result = await GeminiService.getCareerPath(profileText);
            setCareerPath(result);
        } catch (error) {
            setCareerPath("Career path generation mein error aa gaya. Please dobara try karo!");
        } finally {
            setIsLoading(false);
        }
    };

    const careerTips = [
        { icon: '📝', title: 'Resume Tips', items: ['Keep it 1-2 pages', 'Use action verbs', 'Quantify achievements'] },
        { icon: '🎯', title: 'Interview Prep', items: ['Research company', 'Practice STAR method', 'Prepare questions'] },
        { icon: '💼', title: 'Job Search', items: ['LinkedIn optimization', 'Network actively', 'Apply strategically'] },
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
                <Text style={styles.headerTitle}>💼 Career Zone</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.introCard}>
                    <Text style={styles.introTitle}>Career Ko Next Level Pe Le Jao! 🚀</Text>
                    <Text style={styles.introText}>
                        AI se resume analyze karo, career path suggestions lo, aur apne dream job ke liye ready ho jao.
                    </Text>
                </GlassCard>

                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'resume' && styles.tabActive]}
                        onPress={() => {
                            Haptics.selectionAsync();
                            setActiveTab('resume');
                        }}
                    >
                        <Text style={[styles.tabText, activeTab === 'resume' && styles.tabTextActive]}>
                            📄 Resume
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'career' && styles.tabActive]}
                        onPress={() => {
                            Haptics.selectionAsync();
                            setActiveTab('career');
                        }}
                    >
                        <Text style={[styles.tabText, activeTab === 'career' && styles.tabTextActive]}>
                            🎯 Career Path
                        </Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'resume' ? (
                    <>
                        <View style={styles.inputSection}>
                            <Text style={styles.label}>Paste Your Resume Content</Text>
                            <TextInput
                                style={styles.textArea}
                                placeholder="Paste your resume text here for AI analysis..."
                                placeholderTextColor={COLORS.textMuted}
                                value={resumeText}
                                onChangeText={setResumeText}
                                multiline
                                numberOfLines={8}
                                textAlignVertical="top"
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, !resumeText.trim() && styles.buttonDisabled]}
                            onPress={handleAnalyzeResume}
                            disabled={!resumeText.trim() || isLoading}
                        >
                            <LinearGradient
                                colors={resumeText.trim() ? COLORS.gradient.saffron : ['#333', '#333']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.actionButtonGradient}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color={COLORS.text} />
                                ) : (
                                    <>
                                        <Text style={styles.actionButtonIcon}>🔍</Text>
                                        <Text style={styles.actionButtonText}>Analyze Resume</Text>
                                    </>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        {analysis && (
                            <GlassCard style={styles.resultCard}>
                                <Text style={styles.resultTitle}>📊 Resume Analysis</Text>
                                <Text style={styles.resultText}>{analysis}</Text>
                            </GlassCard>
                        )}
                    </>
                ) : (
                    <>
                        <View style={styles.inputSection}>
                            <Text style={styles.label}>Tell Us About Yourself</Text>
                            <TextInput
                                style={styles.textArea}
                                placeholder="Your current role, skills, education, interests, and career goals..."
                                placeholderTextColor={COLORS.textMuted}
                                value={profileText}
                                onChangeText={setProfileText}
                                multiline
                                numberOfLines={6}
                                textAlignVertical="top"
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, !profileText.trim() && styles.buttonDisabled]}
                            onPress={handleGetCareerPath}
                            disabled={!profileText.trim() || isLoading}
                        >
                            <LinearGradient
                                colors={profileText.trim() ? COLORS.gradient.green : ['#333', '#333']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.actionButtonGradient}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color={COLORS.text} />
                                ) : (
                                    <>
                                        <Text style={styles.actionButtonIcon}>🎯</Text>
                                        <Text style={styles.actionButtonText}>Get Career Path</Text>
                                    </>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        {careerPath && (
                            <GlassCard style={styles.resultCard}>
                                <Text style={styles.resultTitle}>🎯 Your Career Path</Text>
                                <Text style={styles.resultText}>{careerPath}</Text>
                            </GlassCard>
                        )}
                    </>
                )}

                <Text style={styles.sectionTitle}>💡 Quick Career Tips</Text>
                <View style={styles.tipsGrid}>
                    {careerTips.map((tip, index) => (
                        <GlassCard key={index} style={styles.tipCard}>
                            <Text style={styles.tipIcon}>{tip.icon}</Text>
                            <Text style={styles.tipTitle}>{tip.title}</Text>
                            {tip.items.map((item, i) => (
                                <Text key={i} style={styles.tipItem}>• {item}</Text>
                            ))}
                        </GlassCard>
                    ))}
                </View>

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
        backgroundColor: `${COLORS.secondary}15`,
        borderColor: `${COLORS.secondary}30`,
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
        minHeight: 150,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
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
    sectionTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    tipsGrid: {},
    tipCard: {
        marginBottom: SPACING.md,
        backgroundColor: COLORS.surfaceLight,
    },
    tipIcon: {
        fontSize: 28,
        marginBottom: SPACING.sm,
    },
    tipTitle: {
        fontSize: FONTS.sizes.md,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    tipItem: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    bottomSpacing: {
        height: 100,
    },
});

export default CareerZoneScreen;
