import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { REMOTE_COMMANDS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const RemoteControlScreen = ({ navigation }) => {
    const [executingCommand, setExecutingCommand] = useState(null);
    const [vehicleStatus, setVehicleStatus] = useState({
        locked: true,
        climate: false,
        lights: false,
        trunk: false,
    });

    const handleCommand = (command) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setExecutingCommand(command.id);

        setTimeout(() => {
            setExecutingCommand(null);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            // Update status based on command
            switch (command.id) {
                case 'lock':
                    setVehicleStatus(prev => ({ ...prev, locked: true }));
                    Alert.alert('✅ Locked', 'Vehicle has been secured.');
                    break;
                case 'unlock':
                    setVehicleStatus(prev => ({ ...prev, locked: false }));
                    Alert.alert('🔓 Unlocked', 'All doors unlocked.');
                    break;
                case 'horn':
                    Alert.alert('📢 Horn & Lights', 'Vehicle is flashing and honking.');
                    break;
                case 'climate':
                    setVehicleStatus(prev => ({ ...prev, climate: !prev.climate }));
                    Alert.alert('❄️ Climate', `Climate control ${vehicleStatus.climate ? 'stopped' : 'started'}.`);
                    break;
                case 'lights':
                    Alert.alert('💡 Lights', 'Headlights flashed 3 times.');
                    break;
                case 'trunk':
                    setVehicleStatus(prev => ({ ...prev, trunk: true }));
                    Alert.alert('📦 Trunk', 'Trunk has been opened.');
                    setTimeout(() => setVehicleStatus(prev => ({ ...prev, trunk: false })), 5000);
                    break;
            }
        }, 1500);
    };

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>📱 Remote Control</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.vehicleCard}>
                    <Text style={styles.vehicleName}>🚐 EV Van #1</Text>
                    <View style={styles.statusRow}>
                        <View style={[styles.statusDot, { backgroundColor: vehicleStatus.locked ? COLORS.success : COLORS.warning }]} />
                        <Text style={styles.statusText}>{vehicleStatus.locked ? 'Locked' : 'Unlocked'}</Text>
                    </View>
                    <View style={styles.statusBadges}>
                        <View style={[styles.badge, vehicleStatus.climate && styles.badgeActive]}>
                            <Text style={styles.badgeText}>❄️ Climate</Text>
                        </View>
                        <View style={[styles.badge, vehicleStatus.trunk && styles.badgeActive]}>
                            <Text style={styles.badgeText}>📦 Trunk</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>

                <View style={styles.commandsGrid}>
                    {REMOTE_COMMANDS.map((command) => (
                        <TouchableOpacity
                            key={command.id}
                            style={styles.commandCard}
                            onPress={() => handleCommand(command)}
                            disabled={executingCommand !== null}
                            activeOpacity={0.7}
                        >
                            <GlassCard style={styles.commandInner}>
                                {executingCommand === command.id ? (
                                    <ActivityIndicator size="small" color={COLORS.primary} />
                                ) : (
                                    <Text style={styles.commandIcon}>{command.icon}</Text>
                                )}
                                <Text style={styles.commandName}>{command.name}</Text>
                                <Text style={styles.commandDesc}>{command.description}</Text>
                            </GlassCard>
                        </TouchableOpacity>
                    ))}
                </View>

                <GlassCard style={styles.locationCard}>
                    <Text style={styles.locationTitle}>📍 Last Known Location</Text>
                    <Text style={styles.locationAddress}>Bangalore, Karnataka</Text>
                    <Text style={styles.locationTime}>Updated 5 min ago</Text>
                    <TouchableOpacity style={styles.mapButton}>
                        <Text style={styles.mapButtonText}>View on Map</Text>
                    </TouchableOpacity>
                </GlassCard>

                <GlassCard style={styles.securityNote}>
                    <Text style={styles.securityIcon}>🔒</Text>
                    <Text style={styles.securityText}>
                        All remote commands are encrypted and require device authentication.
                    </Text>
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
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    vehicleCard: { alignItems: 'center', padding: SPACING.xl, marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    vehicleName: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
    statusDot: { width: 10, height: 10, borderRadius: 5, marginRight: SPACING.sm },
    statusText: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary },
    statusBadges: { flexDirection: 'row' },
    badge: { backgroundColor: COLORS.glass, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.full, marginHorizontal: SPACING.xs },
    badgeActive: { backgroundColor: COLORS.primary + '30' },
    badgeText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    commandsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    commandCard: { width: '48%', marginBottom: SPACING.md },
    commandInner: { alignItems: 'center', padding: SPACING.lg },
    commandIcon: { fontSize: 32, marginBottom: SPACING.sm },
    commandName: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
    commandDesc: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center' },
    locationCard: { marginTop: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    locationTitle: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.sm },
    locationAddress: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    locationTime: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginBottom: SPACING.md },
    mapButton: { backgroundColor: COLORS.primary + '20', paddingVertical: SPACING.sm, borderRadius: RADIUS.md, alignItems: 'center' },
    mapButtonText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
    securityNote: { marginTop: SPACING.lg, flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.success + '10' },
    securityIcon: { fontSize: 20, marginRight: SPACING.md },
    securityText: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.success },
    bottomSpacing: { height: 100 },
});

export default RemoteControlScreen;
