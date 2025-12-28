import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Modal,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { SELF_HEALING_ACTIONS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const SelfHealingScreen = ({ navigation }) => {
    const [healingEvents, setHealingEvents] = useState([]);
    const [successRate, setSuccessRate] = useState(88);
    const [totalHeals, setTotalHeals] = useState(156);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        // Pre-populate some healing events
        setHealingEvents([
            { id: 1, action: 'Auto-Recalibration', status: 'success', time: '2 min ago', target: 'Sensor Array' },
            { id: 2, action: 'Virtual Sensor Fusion', status: 'success', time: '15 min ago', target: 'Temperature Sensor' },
            { id: 3, action: 'Safe-Mode Binding', status: 'success', time: '1 hr ago', target: 'ECU_ADAS_01' },
        ]);
    }, []);

    const generateActionReport = (action) => {
        const time = new Date().toLocaleTimeString();

        const reports = {
            'recalibrate': `🔧 AUTO-RECALIBRATION COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Executed: ${time}

TARGET COMPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Primary sensor array
• Secondary feedback loops
• Actuator reference points

PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Initiating calibration sequence
[${time}] Reading baseline values...
[${time}] Calculating drift compensation
[${time}] Applying correction factors
[${time}] Validating new parameters
[${time}] Storing configuration

CALIBRATION RESULTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Drift Corrected: 0.03°
• New Accuracy: 99.2%
• Confidence: HIGH

✅ Recalibration successful!
   Sensors operating at optimal accuracy.`,

            'virtual-sensor': `🔮 VIRTUAL SENSOR FUSION COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Executed: ${time}

KALMAN FILTER ACTIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When a physical sensor fails or drifts,
NeuroDrive creates a virtual sensor using
data fusion from remaining sensors.

PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Detecting sensor anomaly
[${time}] Initializing Kalman filter
[${time}] Fusing data from 4 sensors
[${time}] Creating virtual estimation
[${time}] Cross-validating output
[${time}] Virtual sensor online

FUSION PARAMETERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Input Sensors: 4
• Filter Order: Extended Kalman
• Update Rate: 100 Hz
• Estimation Error: < 2%

✅ Virtual sensor created!
   System maintains full functionality.`,

            'safe-mode': `🛡️ SAFE-MODE TASK BINDING COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Executed: ${time}

ASIL-B SAFETY PROTOCOL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When a critical task fails, NeuroDrive
automatically rebinds it to a healthy
ECU to maintain safety functions.

PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Detecting task failure
[${time}] Identifying healthy ECUs
[${time}] Selecting backup: ECU_VCU_02
[${time}] Transferring task context
[${time}] Rebinding task execution
[${time}] Verifying safe operation

BINDING DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Source ECU: ECU_ADAS_01
• Target ECU: ECU_VCU_02
• Task Priority: Safety-Critical
• Failover Time: 12ms

✅ Task successfully rebound!
   Safety functions maintained per ASIL-B.`,

            'ota-patch': `📥 OTA MICRO-PATCH DEPLOYED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Executed: ${time}

SECURE UPDATE PROTOCOL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NeuroDrive applies encrypted micro-patches
to fix software-level issues without
full system restart.

PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Detecting software anomaly
[${time}] Identifying affected module
[${time}] Generating micro-patch
[${time}] Signing with SecOC
[${time}] Applying hot-fix
[${time}] Verifying integrity

PATCH DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Patch Size: 2.4 kB
• Module: Communication Stack
• Encryption: AES-256
• Signature: SecOC Verified

✅ Micro-patch applied successfully!
   No system restart required.`,
        };

        return reports[action.id] || `✅ ${action.name} executed successfully at ${time}`;
    };

    const handleActionPress = (action) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsProcessing(true);
        setModalTitle(`${action.icon} ${action.name}`);
        setModalVisible(true);

        setTimeout(() => {
            setModalContent(generateActionReport(action));
            setIsProcessing(false);

            // Add to healing events
            setHealingEvents(prev => [{
                id: Date.now(),
                action: action.name,
                status: 'success',
                time: 'Just now',
                target: 'System Component'
            }, ...prev.slice(0, 9)]);

            // Update stats
            setTotalHeals(prev => prev + 1);
            setSuccessRate(prev => Math.min(99, prev + 0.1));

            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 2000);
    };

    const handleTriggerAll = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsProcessing(true);
        setModalTitle('🔧 Full Self-Healing Cycle');
        setModalVisible(true);

        setTimeout(() => {
            const time = new Date().toLocaleTimeString();
            setModalContent(`🔧 FULL SELF-HEALING CYCLE COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Executed: ${time}

ACTIONS PERFORMED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Auto-Recalibration: COMPLETE
✅ Virtual Sensor Fusion: COMPLETE
✅ Safe-Mode Binding: COMPLETE
✅ OTA Micro-Patch: COMPLETE

SYSTEM STATUS BEFORE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Health Score: 87%
• Active Faults: 3
• Sensor Accuracy: 94%
• Response Time: 52ms

SYSTEM STATUS AFTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Health Score: 98%
• Active Faults: 0
• Sensor Accuracy: 99.5%
• Response Time: 36ms

PERFORMANCE IMPROVEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Health: +11%
• Faults Resolved: 3
• Accuracy: +5.5%
• Latency: -31%

✅ All systems optimized!
   Zero human intervention required.
   
🧠 NeuroDrive: Autonomous healing complete`);

            setIsProcessing(false);
            setTotalHeals(prev => prev + 4);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 3000);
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
                <Text style={styles.headerTitle}>🔧 Self-Healing</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.statsCard}>
                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Text style={[styles.statValue, { color: COLORS.success }]}>{successRate.toFixed(0)}%</Text>
                            <Text style={styles.statLabel}>Success Rate</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>{totalHeals}</Text>
                            <Text style={styles.statLabel}>Total Heals</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={[styles.statValue, { color: COLORS.primary }]}>0</Text>
                            <Text style={styles.statLabel}>Pending</Text>
                        </View>
                    </View>
                </GlassCard>

                <TouchableOpacity style={styles.triggerButton} onPress={handleTriggerAll}>
                    <LinearGradient
                        colors={COLORS.gradient.accent}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.triggerGradient}
                    >
                        <Text style={styles.triggerIcon}>🔧</Text>
                        <Text style={styles.triggerText}>Trigger Full Self-Healing Cycle</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>🛠️ Healing Actions</Text>
                <Text style={styles.sectionSubtitle}>Tap to trigger individual actions</Text>

                <View style={styles.actionsGrid}>
                    {SELF_HEALING_ACTIONS.map((action) => (
                        <TouchableOpacity
                            key={action.id}
                            style={styles.actionCard}
                            onPress={() => handleActionPress(action)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.actionIcon}>{action.icon}</Text>
                            <Text style={styles.actionName}>{action.name}</Text>
                            <Text style={styles.actionDesc}>{action.description}</Text>
                            <View style={styles.actionButton}>
                                <Text style={styles.actionButtonText}>Run</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>📋 Recent Events</Text>
                {healingEvents.map((event) => (
                    <GlassCard key={event.id} style={styles.eventCard}>
                        <View style={styles.eventRow}>
                            <View style={styles.eventLeft}>
                                <View style={[styles.eventDot, { backgroundColor: event.status === 'success' ? COLORS.success : COLORS.warning }]} />
                                <View>
                                    <Text style={styles.eventAction}>{event.action}</Text>
                                    <Text style={styles.eventTarget}>{event.target}</Text>
                                </View>
                            </View>
                            <Text style={styles.eventTime}>{event.time}</Text>
                        </View>
                    </GlassCard>
                ))}

                <View style={styles.bottomSpacing} />
            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>{modalTitle}</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.modalClose}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalScroll}>
                            {isProcessing ? (
                                <View style={styles.processingContainer}>
                                    <ActivityIndicator size="large" color={COLORS.primary} />
                                    <Text style={styles.processingText}>Executing self-healing...</Text>
                                    <Text style={styles.processingSubtext}>Analyzing and correcting anomalies</Text>
                                </View>
                            ) : (
                                <Text style={styles.modalText}>{modalContent}</Text>
                            )}
                        </ScrollView>

                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <LinearGradient
                                colors={COLORS.gradient.primary}
                                style={styles.modalButtonGradient}
                            >
                                <Text style={styles.modalButtonText}>Close</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
    statsCard: { marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
    stat: { alignItems: 'center' },
    statValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 4 },
    triggerButton: { marginBottom: SPACING.xl, ...SHADOWS.medium },
    triggerGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: SPACING.lg, borderRadius: RADIUS.lg },
    triggerIcon: { fontSize: 20, marginRight: SPACING.sm },
    triggerText: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.background },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
    sectionSubtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginBottom: SPACING.md },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    actionCard: { width: '48%', backgroundColor: COLORS.surfaceLight, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.glassBorder },
    actionIcon: { fontSize: 28, marginBottom: SPACING.sm },
    actionName: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
    actionDesc: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginBottom: SPACING.md },
    actionButton: { backgroundColor: COLORS.primary + '20', paddingVertical: SPACING.sm, borderRadius: RADIUS.md, alignItems: 'center' },
    actionButtonText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
    eventCard: { marginBottom: SPACING.sm, backgroundColor: COLORS.surfaceLight },
    eventRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    eventLeft: { flexDirection: 'row', alignItems: 'center' },
    eventDot: { width: 8, height: 8, borderRadius: 4, marginRight: SPACING.md },
    eventAction: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text },
    eventTarget: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    eventTime: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    bottomSpacing: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: COLORS.surface, borderTopLeftRadius: RADIUS.xxl, borderTopRightRadius: RADIUS.xxl, padding: SPACING.xl, maxHeight: '85%' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
    modalTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    modalClose: { fontSize: 24, color: COLORS.textMuted, padding: SPACING.sm },
    modalScroll: { maxHeight: 450 },
    processingContainer: { alignItems: 'center', padding: SPACING.xxl },
    processingText: { color: COLORS.textSecondary, marginTop: SPACING.md, fontSize: FONTS.sizes.md },
    processingSubtext: { color: COLORS.textMuted, marginTop: SPACING.sm, fontSize: FONTS.sizes.sm },
    modalText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 22, fontFamily: 'monospace' },
    modalButton: { marginTop: SPACING.lg },
    modalButtonGradient: { padding: SPACING.md, borderRadius: RADIUS.lg, alignItems: 'center' },
    modalButtonText: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.background },
});

export default SelfHealingScreen;
