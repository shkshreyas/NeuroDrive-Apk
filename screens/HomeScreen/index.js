import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { APP_NAME, VEHICLE_METRICS, QUICK_ACTIONS, DEMO_VEHICLES } from '../../constants';
import GlassCard from '../../components/GlassCard';
import StorageService from '../../services/StorageService';
import { getGreeting } from '../../utils/helpers';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const [vehicles, setVehicles] = useState(DEMO_VEHICLES);
    const [userName, setUserName] = useState('');
    const [hapticsEnabled, setHapticsEnabled] = useState(true);
    const [liveMetrics, setLiveMetrics] = useState({
        latency: 38,
        cpuLoad: 12,
        activeECUs: 87,
        messagesPerSec: 1250,
    });

    useEffect(() => {
        loadUserData();

        const interval = setInterval(() => {
            setLiveMetrics({
                latency: Math.floor(35 + Math.random() * 10),
                cpuLoad: Math.floor(10 + Math.random() * 8),
                activeECUs: Math.floor(85 + Math.random() * 5),
                messagesPerSec: Math.floor(1200 + Math.random() * 100),
            });

            setVehicles(prev => prev.map(v => ({
                ...v,
                health: Math.min(100, Math.max(85, v.health + (Math.random() - 0.5) * 2)),
                km: v.km + Math.floor(Math.random() * 2),
            })));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const loadUserData = async () => {
        const profile = await StorageService.getUserProfile();
        const settings = await StorageService.getSettings();

        if (profile?.name) {
            setUserName(profile.name);
        }
        setHapticsEnabled(settings.haptics !== false);
    };

    const handleQuickAction = (action) => {
        if (hapticsEnabled) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        navigation.navigate(action.screen);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return COLORS.success;
            case 'warning': return COLORS.warning;
            case 'healing': return COLORS.primary;
            default: return COLORS.error;
        }
    };

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>{getGreeting()}{userName ? ',' : ''}</Text>
                        <Text style={styles.userName}>{userName || APP_NAME}</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('About')} style={styles.logoButton}>
                        <Text style={styles.logoEmoji}>🧠</Text>
                    </TouchableOpacity>
                </View>

                <GlassCard style={styles.liveCard}>
                    <View style={styles.liveHeader}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveTitle}>LIVE METRICS</Text>
                    </View>
                    <View style={styles.liveGrid}>
                        <View style={styles.liveItem}>
                            <Text style={styles.liveValue}>{liveMetrics.latency}ms</Text>
                            <Text style={styles.liveLabel}>Latency</Text>
                        </View>
                        <View style={styles.liveItem}>
                            <Text style={styles.liveValue}>{liveMetrics.cpuLoad}%</Text>
                            <Text style={styles.liveLabel}>CPU</Text>
                        </View>
                        <View style={styles.liveItem}>
                            <Text style={styles.liveValue}>{liveMetrics.activeECUs}</Text>
                            <Text style={styles.liveLabel}>ECUs</Text>
                        </View>
                        <View style={styles.liveItem}>
                            <Text style={styles.liveValue}>{liveMetrics.messagesPerSec}</Text>
                            <Text style={styles.liveLabel}>msg/s</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
                    {QUICK_ACTIONS.map((action) => (
                        <TouchableOpacity
                            key={action.id}
                            style={styles.actionCard}
                            onPress={() => handleQuickAction(action)}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={[action.color + '30', action.color + '10']}
                                style={styles.actionGradient}
                            >
                                <Text style={styles.actionIcon}>{action.icon}</Text>
                                <Text style={styles.actionLabel}>{action.label}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>🚐 Fleet Overview</Text>
                {vehicles.slice(0, 3).map((vehicle) => (
                    <TouchableOpacity
                        key={vehicle.id}
                        onPress={() => navigation.navigate('FleetMonitor')}
                        activeOpacity={0.8}
                    >
                        <GlassCard style={styles.vehicleCard}>
                            <View style={styles.vehicleRow}>
                                <View style={styles.vehicleLeft}>
                                    <Text style={styles.vehicleIcon}>🚐</Text>
                                    <View>
                                        <Text style={styles.vehicleName}>{vehicle.name}</Text>
                                        <View style={styles.statusRow}>
                                            <View style={[styles.statusDot, { backgroundColor: getStatusColor(vehicle.status) }]} />
                                            <Text style={[styles.statusText, { color: getStatusColor(vehicle.status) }]}>
                                                {vehicle.status.toUpperCase()}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.vehicleRight}>
                                    <Text style={styles.healthValue}>{Math.round(vehicle.health)}%</Text>
                                    <Text style={styles.kmValue}>{vehicle.km.toLocaleString()} km</Text>
                                </View>
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}

                <Text style={styles.sectionTitle}>📊 Platform Metrics</Text>
                <GlassCard style={styles.metricsCard}>
                    <View style={styles.metricsGrid}>
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>{VEHICLE_METRICS.faultDetectionLatency}</Text>
                            <Text style={styles.metricLabel}>Detection</Text>
                        </View>
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>{VEHICLE_METRICS.selfHealingSuccess}</Text>
                            <Text style={styles.metricLabel}>Self-Heal</Text>
                        </View>
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>{VEHICLE_METRICS.downtimeReduction}</Text>
                            <Text style={styles.metricLabel}>↓ Downtime</Text>
                        </View>
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>{VEHICLE_METRICS.memoryFootprint}</Text>
                            <Text style={styles.metricLabel}>Memory</Text>
                        </View>
                    </View>
                </GlassCard>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: SPACING.xl },
    greeting: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary },
    userName: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.text },
    logoButton: { width: 50, height: 50, backgroundColor: COLORS.glass, borderRadius: 25, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.glassBorder },
    logoEmoji: { fontSize: 24 },
    liveCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.primary + '10', borderColor: COLORS.primary + '30' },
    liveHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
    liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.error, marginRight: SPACING.sm },
    liveTitle: { fontSize: FONTS.sizes.xs, color: COLORS.primary, fontWeight: '700', letterSpacing: 1 },
    liveGrid: { flexDirection: 'row', justifyContent: 'space-around' },
    liveItem: { alignItems: 'center' },
    liveValue: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.primary },
    liveLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    actionsScroll: { marginBottom: SPACING.xl },
    actionCard: { marginRight: SPACING.md, ...SHADOWS.small },
    actionGradient: { width: 80, height: 90, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.glassBorder },
    actionIcon: { fontSize: 28, marginBottom: SPACING.sm },
    actionLabel: { fontSize: FONTS.sizes.xs, color: COLORS.text, fontWeight: '500' },
    vehicleCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    vehicleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    vehicleLeft: { flexDirection: 'row', alignItems: 'center' },
    vehicleIcon: { fontSize: 28, marginRight: SPACING.md },
    vehicleName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: SPACING.xs },
    statusText: { fontSize: FONTS.sizes.xs, fontWeight: '600' },
    vehicleRight: { alignItems: 'flex-end' },
    healthValue: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.success },
    kmValue: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    metricsCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    metricsGrid: { flexDirection: 'row', justifyContent: 'space-around' },
    metric: { alignItems: 'center' },
    metricValue: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.primary },
    metricLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    bottomSpacing: { height: 100 },
});

export default HomeScreen;
