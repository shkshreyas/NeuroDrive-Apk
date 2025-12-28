import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    FlatList,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { AI_RESPONSES } from '../../constants';
import ChatBubble from '../../components/ChatBubble';
import TypingIndicator from '../../components/TypingIndicator';
import StorageService from '../../services/StorageService';

const AIDemoScreen = ({ navigation }) => {
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [hapticsEnabled, setHapticsEnabled] = useState(true);
    const flatListRef = useRef(null);

    useEffect(() => {
        loadSettings();
        addWelcomeMessage();
    }, []);

    const loadSettings = async () => {
        const settings = await StorageService.getSettings();
        setHapticsEnabled(settings.haptics !== false);
    };

    const addWelcomeMessage = () => {
        const welcomeMsg = {
            id: 'welcome',
            text: "Hello! I'm NeuroDrive AI 🧠\n\nAsk me about:\n• Self-healing technology\n• 38ms detection latency\n• Neuro-symbolic AI\n• ASIL-B safety\n• Memory footprint\n• Federated learning",
            isUser: false,
            timestamp: new Date().toISOString(),
        };
        setMessages([welcomeMsg]);
    };

    const getAIResponse = (query) => {
        const q = query.toLowerCase();

        if (q.includes('latency') || q.includes('38') || q.includes('speed') || q.includes('fast')) {
            return AI_RESPONSES.latency;
        }
        if (q.includes('self') || q.includes('heal') || q.includes('recovery') || q.includes('auto')) {
            return AI_RESPONSES.selfHealing;
        }
        if (q.includes('neuro') || q.includes('symbolic') || q.includes('hybrid') || q.includes('ai')) {
            return AI_RESPONSES.neuroSymbolic;
        }
        if (q.includes('asil') || q.includes('safety') || q.includes('iso') || q.includes('26262') || q.includes('complian')) {
            return AI_RESPONSES.safety;
        }
        if (q.includes('memory') || q.includes('footprint') || q.includes('135') || q.includes('size') || q.includes('lightweight')) {
            return AI_RESPONSES.memory;
        }
        if (q.includes('federated') || q.includes('learning') || q.includes('fleet') || q.includes('privacy')) {
            return AI_RESPONSES.federated;
        }
        if (q.includes('ecu') || q.includes('sensor') || q.includes('protocol') || q.includes('can')) {
            return "NeuroDrive monitors 100+ ECUs via CAN-FD, LIN, Ethernet, and FlexRay at up to 1 GB/s. Our edge AI runs locally with <15% CPU load.";
        }
        if (q.includes('cost') || q.includes('save') || q.includes('maintenance') || q.includes('downtime')) {
            return "NeuroDrive delivers 40% less downtime and 25% lower maintenance costs. 88% of issues resolve automatically.";
        }
        if (q.includes('hardware') || q.includes('platform') || q.includes('chip') || q.includes('jetson') || q.includes('esp32')) {
            return "Scales from ESP32-S3 (0.5 TOPS) to NVIDIA Jetson Orin (275 TOPS). TI TDA4VM (8 TOPS) is optimal for most vehicles.";
        }

        return AI_RESPONSES.default;
    };

    const sendMessage = (text) => {
        if (!text || !text.trim() || isLoading) return;

        if (hapticsEnabled) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        const userMessage = {
            id: Date.now().toString(),
            text: text.trim(),
            isUser: true,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, userMessage]);
        const query = text.trim();
        setInputText('');
        setIsLoading(true);

        setTimeout(() => {
            const response = getAIResponse(query);

            const aiMessage = {
                id: (Date.now() + 1).toString(),
                text: response,
                isUser: false,
                timestamp: new Date().toISOString(),
            };

            setMessages(prev => [...prev, aiMessage]);
            setIsLoading(false);
            if (hapticsEnabled) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        }, 600 + Math.random() * 500);
    };

    const handleSend = () => {
        sendMessage(inputText);
    };

    const handleQuickQuestion = (question) => {
        if (hapticsEnabled) {
            Haptics.selectionAsync();
        }
        sendMessage(question);
    };

    const handleSpeak = (text) => {
        if (hapticsEnabled) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        Speech.speak(text, { language: 'en-IN', rate: 0.9 });
    };

    const quickQuestions = [
        "Self-healing?",
        "38ms latency?",
        "Neuro-symbolic AI?",
        "ASIL-B safety?",
        "Memory footprint?",
        "Federated learning?",
    ];

    const renderMessage = ({ item }) => (
        <TouchableOpacity
            onLongPress={() => !item.isUser && handleSpeak(item.text)}
            activeOpacity={0.8}
        >
            <ChatBubble message={item.text} isUser={item.isUser} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <KeyboardAvoidingView
                style={styles.keyboardAvoid}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <LinearGradient
                    colors={[COLORS.background, '#0D1526', COLORS.background]}
                    style={styles.container}
                >
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Text style={styles.backText}>←</Text>
                        </TouchableOpacity>
                        <View style={styles.headerCenter}>
                            <Text style={styles.headerTitle}>🧠 NeuroDrive AI</Text>
                        </View>
                        <TouchableOpacity onPress={() => { setMessages([]); addWelcomeMessage(); }} style={styles.clearButton}>
                            <Text style={styles.clearText}>Clear</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        renderItem={renderMessage}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.messageList}
                        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                        keyboardShouldPersistTaps="handled"
                        ListFooterComponent={
                            <>
                                {isLoading && <TypingIndicator />}
                                {messages.length <= 1 && !isLoading && (
                                    <View style={styles.quickQuestions}>
                                        <Text style={styles.quickTitle}>Tap to ask:</Text>
                                        <View style={styles.quickRow}>
                                            {quickQuestions.map((q, i) => (
                                                <TouchableOpacity
                                                    key={i}
                                                    style={styles.quickChip}
                                                    onPress={() => handleQuickQuestion(q)}
                                                    activeOpacity={0.7}
                                                >
                                                    <Text style={styles.quickText}>{q}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    </View>
                                )}
                            </>
                        }
                    />

                    <View style={styles.inputContainer}>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="Ask about NeuroDrive..."
                                placeholderTextColor={COLORS.textMuted}
                                value={inputText}
                                onChangeText={setInputText}
                                multiline
                                maxLength={500}
                                returnKeyType="send"
                                onSubmitEditing={handleSend}
                                blurOnSubmit={false}
                            />
                            <TouchableOpacity
                                style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                                onPress={handleSend}
                                disabled={!inputText.trim() || isLoading}
                            >
                                <LinearGradient
                                    colors={inputText.trim() ? COLORS.gradient.primary : ['#333', '#333']}
                                    style={styles.sendGradient}
                                >
                                    <Text style={styles.sendIcon}>↑</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </LinearGradient>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    keyboardAvoid: {
        flex: 1,
    },
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.glassBorder,
    },
    backButton: { padding: SPACING.sm },
    backText: { fontSize: 24, color: COLORS.text },
    headerCenter: { alignItems: 'center' },
    headerTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text },
    clearButton: { padding: SPACING.sm },
    clearText: { fontSize: FONTS.sizes.sm, color: COLORS.error, fontWeight: '600' },
    messageList: { padding: SPACING.lg, paddingBottom: 20, flexGrow: 1 },
    quickQuestions: {
        marginTop: SPACING.lg,
        padding: SPACING.md,
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
    },
    quickTitle: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.text,
        marginBottom: SPACING.sm,
        fontWeight: '600',
    },
    quickRow: { flexWrap: 'wrap', flexDirection: 'row' },
    quickChip: {
        backgroundColor: COLORS.primary + '25',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.full,
        marginRight: SPACING.sm,
        marginBottom: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.primary + '50',
    },
    quickText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
    inputContainer: {
        padding: SPACING.md,
        paddingBottom: Platform.OS === 'ios' ? 34 : 90,
        borderTopWidth: 1,
        borderTopColor: COLORS.glassBorder,
        backgroundColor: COLORS.background,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.xl,
        padding: SPACING.sm,
    },
    textInput: {
        flex: 1,
        color: COLORS.text,
        fontSize: FONTS.sizes.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        maxHeight: 80,
    },
    sendButton: { ...SHADOWS.small },
    sendButtonDisabled: { opacity: 0.5 },
    sendGradient: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    sendIcon: { fontSize: 20, color: COLORS.background, fontWeight: '700' },
});

export default AIDemoScreen;
