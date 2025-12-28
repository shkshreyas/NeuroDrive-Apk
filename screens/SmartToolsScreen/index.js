import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    FlatList,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import StorageService from '../../services/StorageService';
import GeminiService from '../../services/GeminiService';

const SmartToolsScreen = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('notes');
    const [notes, setNotes] = useState([]);
    const [newNoteTitle, setNewNoteTitle] = useState('');
    const [newNoteContent, setNewNoteContent] = useState('');
    const [summarizeText, setSummarizeText] = useState('');
    const [summary, setSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isAddingNote, setIsAddingNote] = useState(false);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        const savedNotes = await StorageService.getNotes();
        setNotes(savedNotes);
    };

    const handleAddNote = async () => {
        if (!newNoteTitle.trim() && !newNoteContent.trim()) return;

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        const newNote = await StorageService.addNote({
            title: newNoteTitle.trim() || 'Untitled',
            content: newNoteContent.trim(),
        });

        if (newNote) {
            setNotes([newNote, ...notes]);
            setNewNoteTitle('');
            setNewNoteContent('');
            setIsAddingNote(false);
        }
    };

    const handleDeleteNote = async (id) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        Alert.alert(
            'Delete Note',
            'Kya aap sure ho? Ye note permanently delete ho jayega.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await StorageService.deleteNote(id);
                        setNotes(notes.filter(n => n.id !== id));
                    },
                },
            ]
        );
    };

    const handleSummarize = async () => {
        if (!summarizeText.trim()) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsLoading(true);
        setSummary(null);

        try {
            const result = await GeminiService.summarizeText(summarizeText);
            setSummary(result);
        } catch (error) {
            setSummary("Summarization mein error aa gaya. Please dobara try karo!");
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const renderNote = ({ item }) => (
        <TouchableOpacity
            style={styles.noteCard}
            onLongPress={() => handleDeleteNote(item.id)}
        >
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteContent} numberOfLines={3}>{item.content}</Text>
            <Text style={styles.noteDate}>{formatDate(item.createdAt)}</Text>
        </TouchableOpacity>
    );

    return (
        <LinearGradient
            colors={[COLORS.background, '#0F1629', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🛠️ Smart Tools</Text>
                <View style={styles.placeholder} />
            </View>

            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'notes' && styles.tabActive]}
                    onPress={() => {
                        Haptics.selectionAsync();
                        setActiveTab('notes');
                    }}
                >
                    <Text style={[styles.tabText, activeTab === 'notes' && styles.tabTextActive]}>
                        📝 Notes
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'summarize' && styles.tabActive]}
                    onPress={() => {
                        Haptics.selectionAsync();
                        setActiveTab('summarize');
                    }}
                >
                    <Text style={[styles.tabText, activeTab === 'summarize' && styles.tabTextActive]}>
                        📋 Summarize
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'more' && styles.tabActive]}
                    onPress={() => {
                        Haptics.selectionAsync();
                        setActiveTab('more');
                    }}
                >
                    <Text style={[styles.tabText, activeTab === 'more' && styles.tabTextActive]}>
                        ⚡ More
                    </Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'notes' && (
                <View style={styles.tabContent}>
                    {!isAddingNote ? (
                        <TouchableOpacity
                            style={styles.addNoteButton}
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                setIsAddingNote(true);
                            }}
                        >
                            <LinearGradient
                                colors={COLORS.gradient.saffron}
                                style={styles.addNoteGradient}
                            >
                                <Text style={styles.addNoteIcon}>+</Text>
                                <Text style={styles.addNoteText}>New Note</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ) : (
                        <GlassCard style={styles.addNoteForm}>
                            <TextInput
                                style={styles.noteTitleInput}
                                placeholder="Note Title..."
                                placeholderTextColor={COLORS.textMuted}
                                value={newNoteTitle}
                                onChangeText={setNewNoteTitle}
                            />
                            <TextInput
                                style={styles.noteContentInput}
                                placeholder="Write your note here..."
                                placeholderTextColor={COLORS.textMuted}
                                value={newNoteContent}
                                onChangeText={setNewNoteContent}
                                multiline
                                textAlignVertical="top"
                            />
                            <View style={styles.noteFormButtons}>
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={() => {
                                        setIsAddingNote(false);
                                        setNewNoteTitle('');
                                        setNewNoteContent('');
                                    }}
                                >
                                    <Text style={styles.cancelButtonText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.saveButton}
                                    onPress={handleAddNote}
                                >
                                    <Text style={styles.saveButtonText}>Save</Text>
                                </TouchableOpacity>
                            </View>
                        </GlassCard>
                    )}

                    {notes.length > 0 ? (
                        <FlatList
                            data={notes}
                            renderItem={renderNote}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={styles.notesList}
                            showsVerticalScrollIndicator={false}
                        />
                    ) : (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyEmoji}>📝</Text>
                            <Text style={styles.emptyText}>No notes yet</Text>
                            <Text style={styles.emptySubtext}>Tap + to create your first note</Text>
                        </View>
                    )}
                </View>
            )}

            {activeTab === 'summarize' && (
                <ScrollView style={styles.tabContent} contentContainerStyle={styles.scrollContent}>
                    <GlassCard style={styles.infoCard}>
                        <Text style={styles.infoTitle}>📋 AI Text Summarizer</Text>
                        <Text style={styles.infoText}>
                            Long articles ya documents paste karo, AI use short mein summarize kar dega!
                        </Text>
                    </GlassCard>

                    <View style={styles.inputSection}>
                        <Text style={styles.label}>Paste Your Text</Text>
                        <TextInput
                            style={styles.textArea}
                            placeholder="Paste the text you want to summarize..."
                            placeholderTextColor={COLORS.textMuted}
                            value={summarizeText}
                            onChangeText={setSummarizeText}
                            multiline
                            numberOfLines={8}
                            textAlignVertical="top"
                        />
                    </View>

                    <TouchableOpacity
                        style={[styles.actionButton, !summarizeText.trim() && styles.buttonDisabled]}
                        onPress={handleSummarize}
                        disabled={!summarizeText.trim() || isLoading}
                    >
                        <LinearGradient
                            colors={summarizeText.trim() ? COLORS.gradient.green : ['#333', '#333']}
                            style={styles.actionButtonGradient}
                        >
                            {isLoading ? (
                                <ActivityIndicator color={COLORS.text} />
                            ) : (
                                <>
                                    <Text style={styles.actionButtonIcon}>📋</Text>
                                    <Text style={styles.actionButtonText}>Summarize</Text>
                                </>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>

                    {summary && (
                        <GlassCard style={styles.resultCard}>
                            <Text style={styles.resultTitle}>📝 Summary</Text>
                            <Text style={styles.resultText}>{summary}</Text>
                        </GlassCard>
                    )}
                </ScrollView>
            )}

            {activeTab === 'more' && (
                <ScrollView style={styles.tabContent} contentContainerStyle={styles.scrollContent}>
                    <GlassCard style={styles.comingSoonCard}>
                        <Text style={styles.comingSoonEmoji}>🚧</Text>
                        <Text style={styles.comingSoonTitle}>More Tools Coming Soon!</Text>
                        <Text style={styles.comingSoonText}>
                            We're working on amazing features:
                        </Text>
                        <View style={styles.upcomingList}>
                            <Text style={styles.upcomingItem}>📷 Image to Text (OCR)</Text>
                            <Text style={styles.upcomingItem}>🎤 Voice to Text</Text>
                            <Text style={styles.upcomingItem}>🌐 Website Summarizer</Text>
                            <Text style={styles.upcomingItem}>📊 PDF Analyzer</Text>
                        </View>
                    </GlassCard>
                </ScrollView>
            )}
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
    tabsContainer: {
        flexDirection: 'row',
        marginHorizontal: SPACING.lg,
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.xs,
        marginBottom: SPACING.md,
    },
    tab: {
        flex: 1,
        paddingVertical: SPACING.sm,
        alignItems: 'center',
        borderRadius: RADIUS.md,
    },
    tabActive: {
        backgroundColor: COLORS.surfaceLight,
    },
    tabText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    tabTextActive: {
        color: COLORS.text,
        fontWeight: '700',
    },
    tabContent: {
        flex: 1,
        paddingHorizontal: SPACING.lg,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    addNoteButton: {
        marginBottom: SPACING.lg,
        ...SHADOWS.medium,
    },
    addNoteGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
    },
    addNoteIcon: {
        fontSize: 24,
        color: COLORS.text,
        marginRight: SPACING.sm,
        fontWeight: '700',
    },
    addNoteText: {
        fontSize: FONTS.sizes.md,
        fontWeight: '700',
        color: COLORS.text,
    },
    addNoteForm: {
        marginBottom: SPACING.lg,
    },
    noteTitleInput: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.md,
        paddingBottom: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.glassBorder,
    },
    noteContentInput: {
        fontSize: FONTS.sizes.md,
        color: COLORS.text,
        minHeight: 100,
        marginBottom: SPACING.md,
    },
    noteFormButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    cancelButton: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        marginRight: SPACING.sm,
    },
    cancelButtonText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.md,
    },
    saveButtonText: {
        fontSize: FONTS.sizes.md,
        fontWeight: '600',
        color: COLORS.text,
    },
    notesList: {
        paddingBottom: 100,
    },
    noteCard: {
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    noteTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    noteContent: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 20,
        marginBottom: SPACING.sm,
    },
    noteDate: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.textMuted,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 100,
    },
    emptyEmoji: {
        fontSize: 60,
        marginBottom: SPACING.md,
    },
    emptyText: {
        fontSize: FONTS.sizes.lg,
        color: COLORS.text,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },
    emptySubtext: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textMuted,
    },
    infoCard: {
        marginBottom: SPACING.xl,
        backgroundColor: `${COLORS.accent}10`,
        borderColor: `${COLORS.accent}30`,
    },
    infoTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    infoText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 22,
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
    comingSoonCard: {
        alignItems: 'center',
        padding: SPACING.xxl,
        backgroundColor: COLORS.surfaceLight,
    },
    comingSoonEmoji: {
        fontSize: 60,
        marginBottom: SPACING.md,
    },
    comingSoonTitle: {
        fontSize: FONTS.sizes.xl,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    comingSoonText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
    },
    upcomingList: {},
    upcomingItem: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
    },
});

export default SmartToolsScreen;
