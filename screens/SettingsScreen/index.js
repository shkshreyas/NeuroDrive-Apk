import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import StorageService from '../../services/StorageService';

const SettingsScreen = ({ navigation }) => {
    const [profile, setProfile] = useState(null);
    const [settings, setSettings] = useState({
        haptics: true,
        darkMode: true,
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const userProfile = await StorageService.getUserProfile();
        const userSettings = await StorageService.getSettings();
        setProfile(userProfile);
        setSettings({ ...settings, ...userSettings });
    };

    const handleToggle = async (key) => {
        // Only trigger haptic if haptics is enabled (or if we're enabling it)
        if (settings.haptics || key === 'haptics') {
            Haptics.selectionAsync();
        }
        const newSettings = { ...settings, [key]: !settings[key] };
        setSettings(newSettings);
        await StorageService.saveSettings(newSettings);
    };

    const handleClearData = () => {
        if (settings.haptics) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        }

        Alert.alert(
            'Reset App',
            'Clear all data and restart onboarding?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset',
                    style: 'destructive',
                    onPress: async () => {
                        await StorageService.clearAllData();
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Splash' }],
                        });
                    },
                },
            ]
        );
    };

    const getRoleLabel = (role) => {
        const roles = {
            fleet_manager: 'Fleet Manager 🚐',
            engineer: 'Engineer ⚙️',
            driver: 'Driver 🚗',
            developer: 'Developer 💻',
        };
        return roles[role] || 'User';
    };

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>⚙️ Settings</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {profile && (
                    <GlassCard style={styles.profileCard}>
                        <LinearGradient
                            colors={COLORS.gradient.primary}
                            style={styles.avatarGradient}
                        >
                            <Text style={styles.avatarEmoji}>🧠</Text>
                        </LinearGradient>
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>{profile.name || 'User'}</Text>
                            <Text style={styles.profileRole}>{getRoleLabel(profile.role)}</Text>
                        </View>
                    </GlassCard>
                )}

                <Text style={styles.sectionTitle}>Preferences</Text>
                <GlassCard style={styles.settingsCard}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>📳</Text>
                            <View>
                                <Text style={styles.settingLabel}>Haptic Feedback</Text>
                                <Text style={styles.settingDesc}>Vibration on touch</Text>
                            </View>
                        </View>
                        <Switch
                            value={settings.haptics}
                            onValueChange={() => handleToggle('haptics')}
                            trackColor={{ false: COLORS.surface, true: COLORS.primary }}
                            thumbColor={COLORS.text}
                        />
                    </View>
                    <View style={[styles.settingRow, styles.noBorder]}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>🌙</Text>
                            <View>
                                <Text style={styles.settingLabel}>Dark Mode</Text>
                                <Text style={styles.settingDesc}>Always enabled</Text>
                            </View>
                        </View>
                        <Switch
                            value={true}
                            disabled
                            trackColor={{ true: COLORS.primary }}
                            thumbColor={COLORS.text}
                        />
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Data</Text>
                <GlassCard style={styles.settingsCard}>
                    <TouchableOpacity style={styles.settingRow} onPress={handleClearData}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>🗑️</Text>
                            <View>
                                <Text style={[styles.settingLabel, { color: COLORS.error }]}>Reset App</Text>
                                <Text style={styles.settingDesc}>Clear all data</Text>
                            </View>
                        </View>
                        <Text style={styles.arrow}>→</Text>
                    </TouchableOpacity>
                </GlassCard>

                <Text style={styles.sectionTitle}>About</Text>
                <GlassCard style={styles.settingsCard}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>📱</Text>
                            <View>
                                <Text style={styles.settingLabel}>Version</Text>
                                <Text style={styles.settingDesc}>1.0.0</Text>
                            </View>
                        </View>
                    </View>
                    <View style={[styles.settingRow, styles.noBorder]}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>🧠</Text>
                            <View>
                                <Text style={styles.settingLabel}>NeuroDrive</Text>
                                <Text style={styles.settingDesc}>Self-Healing Edge AI</Text>
                            </View>
                        </View>
                    </View>
                </GlassCard>

                <View style={styles.footer}>
                    <LinearGradient
                        colors={COLORS.gradient.cyber}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.logoBadge}
                    >
                        <Text style={styles.logoIcon}>🧠</Text>
                    </LinearGradient>
                    <Text style={styles.footerTitle}>NeuroDrive</Text>
                    <Text style={styles.footerTagline}>Self-Healing Edge AI</Text>
                    <Text style={styles.footerText}>for Smart Vehicles</Text>

                    <View style={styles.teamBadge}>
                        <LinearGradient
                            colors={['rgba(0, 217, 255, 0.15)', 'rgba(139, 92, 246, 0.15)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.teamGradient}
                        >
                            <Text style={styles.teamLabel}>Crafted with 💙 by</Text>
                            <Text style={styles.teamName}>The T factor</Text>
                        </LinearGradient>
                    </View>
                </View>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.md },
    backButton: { padding: SPACING.sm },
    backText: { fontSize: 24, color: COLORS.text },
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    profileCard: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    avatarGradient: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginRight: SPACING.lg },
    avatarEmoji: { fontSize: 28 },
    profileInfo: { flex: 1 },
    profileName: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
    profileRole: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: SPACING.sm, marginLeft: SPACING.xs },
    settingsCard: { padding: 0, marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.lg, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    noBorder: { borderBottomWidth: 0 },
    settingLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    settingIcon: { fontSize: 22, marginRight: SPACING.md },
    settingLabel: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text, marginBottom: 2 },
    settingDesc: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    arrow: { fontSize: 18, color: COLORS.textMuted },
    footer: { alignItems: 'center', marginTop: SPACING.xl, paddingTop: SPACING.xl, borderTopWidth: 1, borderTopColor: COLORS.glassBorder },
    logoBadge: { width: 60, height: 60, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md },
    logoIcon: { fontSize: 32 },
    footerTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.text },
    footerTagline: { fontSize: FONTS.sizes.md, color: COLORS.primary, marginTop: 4 },
    footerText: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: 2 },
    teamBadge: { marginTop: SPACING.xl, borderRadius: RADIUS.lg, overflow: 'hidden' },
    teamGradient: { paddingVertical: SPACING.md, paddingHorizontal: SPACING.xl, alignItems: 'center', borderRadius: RADIUS.lg, borderWidth: 1, borderColor: 'rgba(0, 217, 255, 0.2)' },
    teamLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginBottom: 4 },
    teamName: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.primary, letterSpacing: 0.5 },
    bottomSpacing: { height: 100 },
});

export default SettingsScreen;
