import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import { ALERTS_DATA } from '../../constants';
import GlassCard from '../../components/GlassCard';

const AlertCenterScreen = ({ navigation }) => {
    const [alerts, setAlerts] = useState(ALERTS_DATA);

    const getAlertColor = (type) => {
        switch (type) {
            case 'critical': return COLORS.error;
            case 'warning': return COLORS.warning;
            case 'success': return COLORS.success;
            default: return COLORS.primary;
        }
    };

    const getAlertIcon = (type) => {
        switch (type) {
            case 'critical': return '🚨';
            case 'warning': return '⚠️';
            case 'success': return '✅';
            default: return 'ℹ️';
        }
    };

    const markAsRead = (id) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
    };

    const clearAll = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setAlerts(prev => prev.map(a => ({ ...a, read: true })));
    };

    const unreadCount = alerts.filter(a => !a.read).length;

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>🚨 Alert Center</Text>
                    {unreadCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{unreadCount}</Text>
                        </View>
                    )}
                </View>
                <TouchableOpacity onPress={clearAll} style={styles.clearButton}>
                    <Text style={styles.clearText}>Clear All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: COLORS.error }]}>{alerts.filter(a => a.type === 'critical').length}</Text>
                            <Text style={styles.summaryLabel}>Critical</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: COLORS.warning }]}>{alerts.filter(a => a.type === 'warning').length}</Text>
                            <Text style={styles.summaryLabel}>Warning</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: COLORS.primary }]}>{alerts.filter(a => a.type === 'info').length}</Text>
                            <Text style={styles.summaryLabel}>Info</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: COLORS.success }]}>{alerts.filter(a => a.type === 'success').length}</Text>
                            <Text style={styles.summaryLabel}>Success</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Recent Alerts</Text>

                {alerts.map((alert) => (
                    <TouchableOpacity
                        key={alert.id}
                        onPress={() => markAsRead(alert.id)}
                        activeOpacity={0.8}
                    >
                        <GlassCard style={[styles.alertCard, !alert.read && styles.alertUnread]}>
                            <View style={styles.alertRow}>
                                <View style={[styles.alertIconContainer, { backgroundColor: getAlertColor(alert.type) + '20' }]}>
                                    <Text style={styles.alertIcon}>{getAlertIcon(alert.type)}</Text>
                                </View>
                                <View style={styles.alertContent}>
                                    <View style={styles.alertHeader}>
                                        <Text style={styles.alertTitle}>{alert.title}</Text>
                                        {!alert.read && <View style={styles.unreadDot} />}
                                    </View>
                                    <Text style={styles.alertMessage}>{alert.message}</Text>
                                    <Text style={styles.alertTime}>{alert.time}</Text>
                                </View>
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}

                <GlassCard style={styles.settingsCard}>
                    <Text style={styles.settingsTitle}>⚙️ Alert Settings</Text>
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Push Notifications</Text>
                        <Text style={styles.settingValue}>Enabled</Text>
                    </View>
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Critical Alerts</Text>
                        <Text style={styles.settingValue}>Immediate</Text>
                    </View>
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Digest Frequency</Text>
                        <Text style={styles.settingValue}>Daily</Text>
                    </View>
                </GlassCard>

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
    headerCenter: { flexDirection: 'row', alignItems: 'center' },
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    badge: { backgroundColor: COLORS.error, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: SPACING.xs },
    badgeText: { fontSize: FONTS.sizes.xs, color: COLORS.text, fontWeight: '700' },
    clearButton: { padding: SPACING.sm },
    clearText: { color: COLORS.primary, fontSize: FONTS.sizes.sm, fontWeight: '600' },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    summaryCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
    summaryItem: { alignItems: 'center' },
    summaryValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700' },
    summaryLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    alertCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    alertUnread: { borderLeftWidth: 3, borderLeftColor: COLORS.primary },
    alertRow: { flexDirection: 'row' },
    alertIconContainer: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md },
    alertIcon: { fontSize: 20 },
    alertContent: { flex: 1 },
    alertHeader: { flexDirection: 'row', alignItems: 'center' },
    alertTitle: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text, flex: 1 },
    unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
    alertMessage: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 4 },
    alertTime: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 4 },
    settingsCard: { marginTop: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    settingsTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    settingRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    settingLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    settingValue: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '500' },
    bottomSpacing: { height: 100 },
});

export default AlertCenterScreen;
