import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import GeminiService from '../../services/GeminiService';
import StorageService from '../../services/StorageService';
import ChatBubble from '../../components/ChatBubble';
import TypingIndicator from '../../components/TypingIndicator';

const AIChatScreen = ({ navigation }) => {
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const flatListRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        loadChatHistory();
        addWelcomeMessage();
    }, []);

    const loadChatHistory = async () => {
        const history = await StorageService.getChatHistory();
        if (history.length > 0) {
            setMessages(history);
        }
    };

    const addWelcomeMessage = () => {
        const welcomeMsg = {
            id: 'welcome',
            text: "Namaste! 🙏 Main hoon NeuroDrive AI, aapka personal assistant. Mujhse kuch bhi pucho - career, government schemes, startup ideas, ya bas baat karo. Hinglish mein baat karte hain!",
            isUser: false,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => {
            if (prev.length === 0 || prev[0].id !== 'welcome') {
                return [welcomeMsg, ...prev];
            }
            return prev;
        });
    };

    const handleSend = async () => {
        if (!inputText.trim() || isLoading) return;

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        const userMessage = {
            id: Date.now().toString(),
            text: inputText.trim(),
            isUser: true,
            timestamp: new Date().toISOString(),
        };

        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInputText('');
        setIsLoading(true);

        try {
            const response = await GeminiService.generateResponse(
                inputText.trim(),
                'mentor',
                messages.slice(-10)
            );

            const aiMessage = {
                id: (Date.now() + 1).toString(),
                text: response,
                isUser: false,
                timestamp: new Date().toISOString(),
            };

            const updatedMessages = [...newMessages, aiMessage];
            setMessages(updatedMessages);
            await StorageService.saveChatHistory(updatedMessages);
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage = {
                id: (Date.now() + 1).toString(),
                text: "Arey yaar, kuch technical issue aa gaya. Please dobara try karo! 🙏",
                isUser: false,
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSpeak = (text) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        if (isSpeaking) {
            Speech.stop();
            setIsSpeaking(false);
        } else {
            setIsSpeaking(true);
            Speech.speak(text, {
                language: 'hi-IN',
                pitch: 1.0,
                rate: 0.9,
                onDone: () => setIsSpeaking(false),
                onStopped: () => setIsSpeaking(false),
                onError: () => setIsSpeaking(false),
            });
        }
    };

    const handleClearChat = async () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        setMessages([]);
        await StorageService.saveChatHistory([]);
        addWelcomeMessage();
    };

    const renderMessage = ({ item, index }) => (
        <TouchableOpacity
            activeOpacity={0.9}
            onLongPress={() => !item.isUser && handleSpeak(item.text)}
        >
            <ChatBubble message={item.text} isUser={item.isUser} />
        </TouchableOpacity>
    );

    const renderSuggestions = () => (
        <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Quick Questions</Text>
            <View style={styles.suggestionsRow}>
                {[
                    "Startup India ke benefits batao",
                    "Resume improve kaise karu?",
                    "Career mein growth ke tips",
                ].map((suggestion, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.suggestionChip}
                        onPress={() => {
                            setInputText(suggestion);
                            Haptics.selectionAsync();
                        }}
                    >
                        <Text style={styles.suggestionText}>{suggestion}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.keyboardAvoid}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
            <LinearGradient
                colors={[COLORS.background, '#0F1629', COLORS.background]}
                style={styles.container}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={styles.backText}>←</Text>
                    </TouchableOpacity>
                    <View style={styles.headerCenter}>
                        <Text style={styles.headerTitle}>🤖 AI Assistant</Text>
                        <Text style={styles.headerSubtitle}>Hinglish mein baat karo</Text>
                    </View>
                    <TouchableOpacity onPress={handleClearChat} style={styles.clearButton}>
                        <Text style={styles.clearText}>Clear</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    ref={flatListRef}
                    data={messages}
                    renderItem={renderMessage}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.messageList}
                    inverted={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                    keyboardShouldPersistTaps="handled"
                    ListFooterComponent={
                        <>
                            {isLoading && <TypingIndicator />}
                            {messages.length <= 1 && renderSuggestions()}
                        </>
                    }
                />

                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            ref={inputRef}
                            style={styles.textInput}
                            placeholder="Message likho yahan..."
                            placeholderTextColor={COLORS.textMuted}
                            value={inputText}
                            onChangeText={setInputText}
                            multiline
                            maxLength={1000}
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
                    {isSpeaking && (
                        <TouchableOpacity style={styles.stopSpeakingButton} onPress={() => handleSpeak('')}>
                            <Text style={styles.stopSpeakingText}>🔊 Speaking... Tap to stop</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    keyboardAvoid: {
        flex: 1,
    },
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.glassBorder,
    },
    backButton: {
        padding: SPACING.sm,
    },
    backText: {
        fontSize: 24,
        color: COLORS.text,
    },
    headerCenter: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
    },
    headerSubtitle: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.textSecondary,
    },
    clearButton: {
        padding: SPACING.sm,
    },
    clearText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.error,
        fontWeight: '600',
    },
    messageList: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
        flexGrow: 1,
    },
    suggestionsContainer: {
        marginTop: SPACING.xl,
        padding: SPACING.md,
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
    },
    suggestionsTitle: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.md,
        fontWeight: '600',
    },
    suggestionsRow: {
        flexWrap: 'wrap',
        flexDirection: 'row',
    },
    suggestionChip: {
        backgroundColor: COLORS.glass,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.full,
        marginRight: SPACING.sm,
        marginBottom: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    suggestionText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
    },
    inputContainer: {
        padding: SPACING.lg,
        paddingBottom: Platform.OS === 'ios' ? 34 : 90,
        borderTopWidth: 1,
        borderTopColor: COLORS.glassBorder,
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
        maxHeight: 100,
    },
    sendButton: {
        ...SHADOWS.small,
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
    sendGradient: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendIcon: {
        fontSize: 20,
        color: COLORS.text,
        fontWeight: '700',
    },
    stopSpeakingButton: {
        marginTop: SPACING.sm,
        padding: SPACING.sm,
        alignItems: 'center',
    },
    stopSpeakingText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.primary,
    },
});

export default AIChatScreen;
