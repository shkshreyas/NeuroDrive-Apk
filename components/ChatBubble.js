import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme';

const ChatBubble = ({ message, isUser = false }) => {
    if (!message) return null;

    if (isUser) {
        return (
            <View style={styles.userContainer}>
                <LinearGradient
                    colors={COLORS.gradient.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.userBubble}
                >
                    <Text style={styles.userText}>{message}</Text>
                </LinearGradient>
            </View>
        );
    }

    return (
        <View style={styles.aiContainer}>
            <View style={styles.aiAvatar}>
                <Text style={styles.avatarText}>🧠</Text>
            </View>
            <View style={styles.aiBubble}>
                <Text style={styles.aiText}>{message}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    userContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginBottom: SPACING.md,
        paddingLeft: SPACING.xxxl,
    },
    userBubble: {
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
        borderBottomRightRadius: RADIUS.sm,
        maxWidth: '100%',
    },
    userText: {
        color: COLORS.background,
        fontSize: FONTS.sizes.md,
        lineHeight: 22,
        fontWeight: '500',
    },
    aiContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
        paddingRight: SPACING.xxxl,
    },
    aiAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.surfaceLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.sm,
    },
    avatarText: {
        fontSize: 18,
    },
    aiBubble: {
        flex: 1,
        backgroundColor: COLORS.surfaceLight,
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
        borderTopLeftRadius: RADIUS.sm,
    },
    aiText: {
        color: COLORS.text,
        fontSize: FONTS.sizes.md,
        lineHeight: 22,
    },
});

export default ChatBubble;
