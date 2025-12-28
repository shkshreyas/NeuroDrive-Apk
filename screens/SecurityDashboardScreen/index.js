import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { SECURITY_EVENTS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const SecurityDashboardScreen = ({ navigation }) => {
    const [threatLevel, setThreatLevel] = useState('LOW');

    const handleRunScan = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        Alert.alert(
            'Security Scan',
            'Running comprehensive security scan...\n\n✅ ECU Firmware: Verified\n✅ SecOC Authentication: Active\n✅ TLS Encryption: Enabled\n✅ Anomaly Detection: Clear\n\nNo threats detected.',
            [{ text: 'OK' }]
        );
    };

    const getEventIcon = (type) => {
        switch (type) {
            case 'scan': return '🔍';
            case 'auth': return '🔐';
            case 'update': return '📥';
            case 'threat': return '🚨';
            default: return '📋';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'passed': case 'success': return COLORS.success;
            case 'blocked': return COLORS.warning;
            case 'failed': return COLORS.error;
            default: return COLORS.textMuted;
        }
    };

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🔐 Security</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.threatCard}>
                    <Text style={styles.threatLabel}>Threat Level</Text>
                    <View style={[styles.threatBadge, { backgroundColor: COLORS.success + '20' }]}>
                        <Text style={[styles.threatText, { color: COLORS.success }]}>{threatLevel}</Text>
                    </View>
                    <Text style={styles.threatSubtext}>All systems secure</Text>
                </GlassCard>

                <TouchableOpacity style={styles.scanButton} onPress={handleRunScan}>
                    <LinearGradient colors={COLORS.gradient.primary} style={styles.scanGradient}>
                        <Text style={styles.scanIcon}>🛡️</Text>
                        <Text style={styles.scanText}>Run Security Scan</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={styles.statsGrid}>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🔒</Text>
                        <Text style={styles.statValue}>TLS 1.3</Text>
                        <Text style={styles.statLabel}>Encryption</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>✅</Text>
                        <Text style={styles.statValue}>SecOC</Text>
                        <Text style={styles.statLabel}>Auth</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statIcon}>🛡️</Text>
                        <Text style={styles.statValue}>Active</Text>
                        <Text style={styles.statLabel}>Firewall</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>🔐 Security Features</Text>
                <GlassCard style={styles.featuresCard}>
                    <View style={styles.featureRow}>
                        <Text style={styles.featureText}>SecOC Message Authentication</Text>
                        <Text style={styles.featureStatus}>✅</Text>
                    </View>
                    <View style={styles.featureRow}>
                        <Text style={styles.featureText}>AES-256 Data Encryption</Text>
                        <Text style={styles.featureStatus}>✅</Text>
                    </View>
                    <View style={styles.featureRow}>
                        <Text style={styles.featureText}>Secure Boot Chain</Text>
                        <Text style={styles.featureStatus}>✅</Text>
                    </View>
                    <View style={styles.featureRow}>
                        <Text style={styles.featureText}>Anomaly Detection AI</Text>
                        <Text style={styles.featureStatus}>✅</Text>
                    </View>
                    <View style={styles.featureRow}>
                        <Text style={styles.featureText}>OTA Signature Verification</Text>
                        <Text style={styles.featureStatus}>✅</Text>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>📋 Security Log</Text>
                {SECURITY_EVENTS.map((event) => (
                    <GlassCard key={event.id} style={styles.eventCard}>
                        <View style={styles.eventRow}>
                            <View style={styles.eventLeft}>
                                <Text style={styles.eventIcon}>{getEventIcon(event.type)}</Text>
                                <View>
                                    <Text style={styles.eventTitle}>{event.title}</Text>
                                    <Text style={styles.eventTime}>{event.time}</Text>
                                </View>
                            </View>
                            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(event.status) + '20' }]}>
                                <Text style={[styles.statusText, { color: getStatusColor(event.status) }]}>
                                    {event.status.toUpperCase()}
                                </Text>
                            </View>
                        </View>
                    </GlassCard>
                ))}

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
    threatCard: { alignItems: 'center', padding: SPACING.xl, marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    threatLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    threatBadge: { paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: RADIUS.full },
    threatText: { fontSize: FONTS.sizes.xxl, fontWeight: '800' },
    threatSubtext: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: SPACING.sm },
    scanButton: { marginBottom: SPACING.xl, ...SHADOWS.medium },
    scanGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: SPACING.lg, borderRadius: RADIUS.lg },
    scanIcon: { fontSize: 20, marginRight: SPACING.sm },
    scanText: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.background },
    statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xl },
    statCard: { flex: 1, marginHorizontal: 4, alignItems: 'center' },
    statIcon: { fontSize: 24, marginBottom: SPACING.sm },
    statValue: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    featuresCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    featureRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    featureText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    featureStatus: { fontSize: 16 },
    eventCard: { marginBottom: SPACING.sm, backgroundColor: COLORS.surfaceLight },
    eventRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    eventLeft: { flexDirection: 'row', alignItems: 'center' },
    eventIcon: { fontSize: 20, marginRight: SPACING.md },
    eventTitle: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text },
    eventTime: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    statusBadge: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: RADIUS.sm },
    statusText: { fontSize: FONTS.sizes.xs, fontWeight: '600' },
    bottomSpacing: { height: 100 },
});

export default SecurityDashboardScreen;
