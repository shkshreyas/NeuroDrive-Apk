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
import { FAULT_TYPES, SELF_HEALING_ACTIONS, SUPPORTED_PROTOCOLS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const DiagnosticsScreen = ({ navigation }) => {
    const [activeFaults, setActiveFaults] = useState([]);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        setActiveFaults([
            { ...FAULT_TYPES[0], timestamp: new Date().toISOString(), ecu: 'ECU_ADAS_01' },
            { ...FAULT_TYPES[4], timestamp: new Date().toISOString(), ecu: 'ECU_BMS_03' },
        ]);
    }, []);

    const generateScanReport = () => {
        const time = new Date().toLocaleTimeString();
        const faultCount = Math.floor(Math.random() * 3);

        return `🔍 FULL DIAGNOSTIC SCAN REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated: ${time}

SCAN PARAMETERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Scan Duration: 2.4 seconds
• ECUs Scanned: 87
• Protocols: CAN-FD, LIN, Ethernet
• Sensors Checked: 156

EDGE AI ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Detection Latency: 38ms
• Neural Network: CNN/LSTM Active
• Symbolic Engine: Drools-C Ready
• CPU Utilization: 14%
• Memory Usage: 72/135 kB

ECU STATUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ ADAS Controller - Online
✅ Battery Management - Normal
✅ Vehicle Control Unit - Active
✅ Telematics Control - Connected
✅ Powertrain Control - Healthy
${faultCount > 0 ? '⚠️ Infotainment ECU - Minor Lag' : '✅ Infotainment ECU - Normal'}

NETWORK HEALTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• CAN-FD Bus: 1,250 msg/sec
• LIN Network: 120 msg/sec
• Ethernet: 850 Mbps
• Error Rate: 0.002%

FAULT SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Critical Faults: 0
• High Priority: 0
• Medium Priority: ${faultCount}
• Low Priority: ${Math.floor(Math.random() * 2)}

${faultCount > 0 ? `RECOMMENDATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️ Consider running auto-recalibration
   for optimal sensor performance.` : `RESULT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ All systems operating within
   normal parameters.`}

🧠 NeuroDrive Edge AI: Scan Complete`;
    };

    const generateHealingReport = () => {
        const time = new Date().toLocaleTimeString();
        const action = SELF_HEALING_ACTIONS[Math.floor(Math.random() * SELF_HEALING_ACTIONS.length)];

        return `🔧 SELF-HEALING CYCLE REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Initiated: ${time}

HEALING ACTIONS APPLIED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. ${SELF_HEALING_ACTIONS[0].icon} ${SELF_HEALING_ACTIONS[0].name}
   Status: ✅ Completed
   
2. ${SELF_HEALING_ACTIONS[1].icon} ${SELF_HEALING_ACTIONS[1].name}
   Status: ✅ Completed
   
3. ${SELF_HEALING_ACTIONS[2].icon} ${SELF_HEALING_ACTIONS[2].name}
   Status: ✅ Completed

PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Initiating self-healing cycle
[${time}] Scanning for anomalies...
[${time}] Detected: Minor sensor drift
[${time}] Applying auto-recalibration
[${time}] Kalman filter fusion active
[${time}] Verifying corrections...
[${time}] All corrections verified

BEFORE / AFTER METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Sensor Accuracy: 94% → 99%
• Response Time: 45ms → 38ms
• Error Rate: 0.8% → 0.1%
• Health Score: 87% → 96%

AUTONOMOUS RECOVERY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Zero human intervention required
✅ Zero cloud dependency
✅ Recovery time: 1.8 seconds
✅ ASIL-B compliance maintained

RESULT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Self-healing successful!
   All systems restored to optimal
   operating conditions.

🧠 NeuroDrive: Autonomous recovery complete`;
    };

    const handleStartScan = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsScanning(true);
        setScanProgress(0);

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsScanning(false);
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

                    // Show report modal
                    setModalTitle('🔍 Diagnostic Report');
                    setModalContent(generateScanReport());
                    setModalVisible(true);

                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleTriggerHealing = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsProcessing(true);
        setModalTitle('🔧 Self-Healing');
        setModalVisible(true);

        setTimeout(() => {
            setModalContent(generateHealingReport());
            setIsProcessing(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            // Clear some faults
            setActiveFaults(prev => prev.slice(0, 1));
        }, 2500);
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'critical': return COLORS.critical;
            case 'high': return COLORS.error;
            case 'medium': return COLORS.warning;
            default: return COLORS.success;
        }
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
                <Text style={styles.headerTitle}>🔍 Diagnostics</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity
                    style={styles.scanButton}
                    onPress={handleStartScan}
                    disabled={isScanning}
                >
                    <LinearGradient
                        colors={isScanning ? ['#333', '#333'] : COLORS.gradient.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.scanButtonGradient}
                    >
                        {isScanning ? (
                            <View style={styles.scanProgress}>
                                <Text style={styles.scanButtonText}>Scanning... {scanProgress}%</Text>
                                <View style={styles.progressBar}>
                                    <View style={[styles.progressFill, { width: `${scanProgress}%` }]} />
                                </View>
                            </View>
                        ) : (
                            <>
                                <Text style={styles.scanIcon}>🔍</Text>
                                <Text style={styles.scanButtonText}>Run Full Diagnostic Scan</Text>
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.healButton}
                    onPress={handleTriggerHealing}
                >
                    <LinearGradient
                        colors={COLORS.gradient.accent}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.scanButtonGradient}
                    >
                        <Text style={styles.scanIcon}>🔧</Text>
                        <Text style={styles.scanButtonText}>Trigger Self-Healing Cycle</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <GlassCard style={styles.statsCard}>
                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>38ms</Text>
                            <Text style={styles.statLabel}>Detection Time</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>92%</Text>
                            <Text style={styles.statLabel}>Accuracy</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={[styles.statValue, { color: COLORS.warning }]}>
                                {activeFaults.length}
                            </Text>
                            <Text style={styles.statLabel}>Active Faults</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>📡 Active Protocols</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.protocolsScroll}>
                    {SUPPORTED_PROTOCOLS.map((protocol) => (
                        <View key={protocol.id} style={styles.protocolCard}>
                            <View style={styles.protocolDot} />
                            <Text style={styles.protocolName}>{protocol.name}</Text>
                        </View>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>⚠️ Active Faults ({activeFaults.length})</Text>
                {activeFaults.length > 0 ? (
                    activeFaults.map((fault, index) => (
                        <GlassCard key={index} style={styles.faultCard}>
                            <View style={styles.faultHeader}>
                                <View style={styles.faultLeft}>
                                    <Text style={styles.faultIcon}>{fault.icon}</Text>
                                    <View>
                                        <Text style={styles.faultName}>{fault.name}</Text>
                                        <Text style={styles.faultEcu}>{fault.ecu}</Text>
                                    </View>
                                </View>
                                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(fault.severity) }]}>
                                    <Text style={styles.severityText}>{fault.severity.toUpperCase()}</Text>
                                </View>
                            </View>
                        </GlassCard>
                    ))
                ) : (
                    <GlassCard style={styles.noFaultsCard}>
                        <Text style={styles.noFaultsEmoji}>✅</Text>
                        <Text style={styles.noFaultsText}>All Systems Operational</Text>
                    </GlassCard>
                )}

                <Text style={styles.sectionTitle}>🔧 Self-Healing Actions</Text>
                <View style={styles.actionsGrid}>
                    {SELF_HEALING_ACTIONS.map((action) => (
                        <TouchableOpacity
                            key={action.id}
                            style={styles.healingCard}
                            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        >
                            <Text style={styles.healingIcon}>{action.icon}</Text>
                            <Text style={styles.healingName}>{action.name}</Text>
                            <Text style={styles.healingDesc}>{action.description}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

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
                                    <Text style={styles.processingText}>Running self-healing cycle...</Text>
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
    scanButton: { marginBottom: SPACING.md, ...SHADOWS.medium },
    healButton: { marginBottom: SPACING.xl, ...SHADOWS.medium },
    scanButtonGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: SPACING.lg, borderRadius: RADIUS.lg },
    scanIcon: { fontSize: 20, marginRight: SPACING.sm },
    scanButtonText: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.background },
    scanProgress: { width: '100%', alignItems: 'center' },
    progressBar: { width: '80%', height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2, marginTop: SPACING.sm, overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: COLORS.text, borderRadius: 2 },
    statsCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
    stat: { alignItems: 'center' },
    statValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 4 },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    protocolsScroll: { marginBottom: SPACING.xl },
    protocolCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surfaceLight, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.full, marginRight: SPACING.sm, borderWidth: 1, borderColor: COLORS.glassBorder },
    protocolDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.success, marginRight: SPACING.sm },
    protocolName: { fontSize: FONTS.sizes.sm, color: COLORS.text, fontWeight: '500' },
    faultCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    faultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    faultLeft: { flexDirection: 'row', alignItems: 'center' },
    faultIcon: { fontSize: 24, marginRight: SPACING.md },
    faultName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    faultEcu: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    severityBadge: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: RADIUS.sm },
    severityText: { fontSize: FONTS.sizes.xs, color: COLORS.text, fontWeight: '700' },
    noFaultsCard: { alignItems: 'center', padding: SPACING.xxl, marginBottom: SPACING.xl },
    noFaultsEmoji: { fontSize: 40, marginBottom: SPACING.md },
    noFaultsText: { fontSize: FONTS.sizes.lg, color: COLORS.success, fontWeight: '600' },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    healingCard: { width: '48%', backgroundColor: COLORS.surfaceLight, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.glassBorder },
    healingIcon: { fontSize: 24, marginBottom: SPACING.sm },
    healingName: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
    healingDesc: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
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

export default DiagnosticsScreen;
