import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Modal,
    ActivityIndicator,
    TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { DEMO_VEHICLES, SELF_HEALING_ACTIONS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const FleetMonitorScreen = ({ navigation }) => {
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [vehicles, setVehicles] = useState(DEMO_VEHICLES);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [connectModalVisible, setConnectModalVisible] = useState(false);
    const [connectionCode, setConnectionCode] = useState('');
    const [connectionStep, setConnectionStep] = useState('input');

    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return COLORS.success;
            case 'warning': return COLORS.warning;
            case 'healing': return COLORS.primary;
            case 'offline': return COLORS.error;
            default: return COLORS.textMuted;
        }
    };

    const getHealthColor = (health) => {
        if (health >= 95) return COLORS.success;
        if (health >= 85) return COLORS.warning;
        return COLORS.error;
    };

    const getTotalKm = () => {
        return vehicles.reduce((sum, v) => sum + v.km, 0).toLocaleString();
    };

    const handleVehiclePress = (vehicle) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setSelectedVehicle(selectedVehicle?.id === vehicle.id ? null : vehicle);
    };

    const generateDiagnoseResponse = (vehicle) => {
        return `🔍 DIAGNOSTIC SCAN COMPLETE - ${vehicle.name}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SYSTEM STATUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ CAN-FD Bus: Active (87 ECUs responding)
✅ LIN Network: Normal operation
✅ Sensor Array: ${vehicle.health > 95 ? 'All sensors calibrated' : '2 sensors need recalibration'}
✅ Power System: Voltage stable at 12.6V

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EDGE AI ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Detection Latency: 38ms
CPU Load: 12%
Memory Used: 68/135 kB

${vehicle.health < 95 ? '⚠️ RECOMMENDATION:\nSchedule sensor recalibration within 500 km.' : '✅ Vehicle operating optimally.\nNo action required.'}`;
    };

    const generateHealResponse = (vehicle) => {
        const actions = SELF_HEALING_ACTIONS.slice(0, 3);
        const action = actions[Math.floor(Math.random() * actions.length)];
        const time = new Date().toLocaleTimeString();

        return `🔧 SELF-HEALING INITIATED - ${vehicle.name}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTION APPLIED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${action.icon} ${action.name}
${action.description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROCESS LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[${time}] Fault detected: Minor sensor drift
[${time}] Analyzing root cause...
[${time}] Applying ${action.name.toLowerCase()}...
[${time}] Verification complete

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESULT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Self-healing successful!
Health restored to ${Math.min(100, vehicle.health + 5)}%

🧠 NeuroDrive autonomous recovery completed without human intervention.`;
    };

    const generateLogsResponse = (vehicle) => {
        const now = new Date();
        const logs = [];
        for (let i = 0; i < 8; i++) {
            const time = new Date(now - i * 300000);
            const logTypes = [
                { type: 'INFO', msg: 'Sensor data processed', icon: '📡' },
                { type: 'INFO', msg: 'ECU heartbeat received', icon: '💚' },
                { type: 'DEBUG', msg: 'CAN message: 0x200', icon: '📶' },
                { type: 'INFO', msg: 'Edge AI inference complete', icon: '🧠' },
                { type: vehicle.status === 'warning' ? 'WARN' : 'INFO', msg: vehicle.status === 'warning' ? 'Thermal threshold approaching' : 'System nominal', icon: vehicle.status === 'warning' ? '⚠️' : '✅' },
            ];
            const log = logTypes[Math.floor(Math.random() * logTypes.length)];
            logs.push(`[${time.toLocaleTimeString()}] ${log.icon} ${log.type}: ${log.msg}`);
        }

        return `📋 SYSTEM LOGS - ${vehicle.name}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAST 40 MINUTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${logs.join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STATISTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Total messages: 1,250/sec
• Fault events: ${vehicle.status === 'warning' ? '3' : '0'}
• Self-heal triggers: ${vehicle.status === 'healing' ? '1 (in progress)' : '0'}
• Uptime: 99.8%`;
    };

    const handleAction = (action, vehicle) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsProcessing(true);
        setModalVisible(true);

        let title = '';
        let contentGenerator = null;

        switch (action) {
            case 'diagnose':
                title = '🔍 Diagnostic Report';
                contentGenerator = generateDiagnoseResponse;
                break;
            case 'heal':
                title = '🔧 Self-Healing';
                contentGenerator = generateHealResponse;
                break;
            case 'logs':
                title = '📋 System Logs';
                contentGenerator = generateLogsResponse;
                break;
        }

        setModalTitle(title);

        setTimeout(() => {
            setModalContent(contentGenerator(vehicle));
            setIsProcessing(false);

            if (action === 'heal') {
                setVehicles(prev => prev.map(v =>
                    v.id === vehicle.id
                        ? { ...v, health: Math.min(100, v.health + 5), status: 'online' }
                        : v
                ));
                if (selectedVehicle?.id === vehicle.id) {
                    setSelectedVehicle(prev => ({ ...prev, health: Math.min(100, prev.health + 5), status: 'online' }));
                }
            }

            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 1500);
    };

    const handleConnect = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setConnectModalVisible(true);
        setConnectionStep('input');
        setConnectionCode('');
    };

    const handleVerifyCode = () => {
        if (connectionCode.length < 6) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            return;
        }

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setConnectionStep('connecting');

        setTimeout(() => {
            setConnectionStep('success');
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 2000);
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
                <Text style={styles.headerTitle}>🚐 Fleet Monitor</Text>
                <TouchableOpacity onPress={handleConnect} style={styles.addButton}>
                    <Text style={styles.addText}>+</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.overviewCard}>
                    <Text style={styles.overviewTitle}>Fleet Overview</Text>
                    <View style={styles.overviewStats}>
                        <View style={styles.overviewStat}>
                            <Text style={styles.overviewValue}>{vehicles.length}</Text>
                            <Text style={styles.overviewLabel}>Total</Text>
                        </View>
                        <View style={styles.overviewStat}>
                            <Text style={[styles.overviewValue, { color: COLORS.success }]}>
                                {vehicles.filter(v => v.status === 'online').length}
                            </Text>
                            <Text style={styles.overviewLabel}>Online</Text>
                        </View>
                        <View style={styles.overviewStat}>
                            <Text style={[styles.overviewValue, { color: COLORS.primary }]}>
                                {vehicles.filter(v => v.status === 'healing').length}
                            </Text>
                            <Text style={styles.overviewLabel}>Healing</Text>
                        </View>
                        <View style={styles.overviewStat}>
                            <Text style={styles.overviewValue}>{getTotalKm()}</Text>
                            <Text style={styles.overviewLabel}>KM</Text>
                        </View>
                    </View>
                </GlassCard>

                <TouchableOpacity style={styles.connectBanner} onPress={handleConnect}>
                    <LinearGradient
                        colors={COLORS.gradient.cyber}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.connectGradient}
                    >
                        <Text style={styles.connectIcon}>🔗</Text>
                        <View style={styles.connectTextContainer}>
                            <Text style={styles.connectTitle}>Connect New Vehicle</Text>
                            <Text style={styles.connectSubtitle}>Pair via secure OBD-II code</Text>
                        </View>
                        <Text style={styles.connectArrow}>→</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>Vehicles</Text>

                {vehicles.map((vehicle) => (
                    <TouchableOpacity
                        key={vehicle.id}
                        onPress={() => handleVehiclePress(vehicle)}
                        activeOpacity={0.85}
                    >
                        <GlassCard
                            style={[
                                styles.vehicleCard,
                                selectedVehicle?.id === vehicle.id && styles.vehicleCardSelected,
                            ]}
                        >
                            <View style={styles.vehicleHeader}>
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
                                    <Text style={[styles.healthValue, { color: getHealthColor(vehicle.health) }]}>
                                        {vehicle.health}%
                                    </Text>
                                    <Text style={styles.healthLabel}>Health</Text>
                                </View>
                            </View>

                            {selectedVehicle?.id === vehicle.id && (
                                <View style={styles.vehicleDetails}>
                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Distance Logged</Text>
                                        <Text style={styles.detailValue}>{vehicle.km.toLocaleString()} km</Text>
                                    </View>
                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>ECUs Monitored</Text>
                                        <Text style={styles.detailValue}>87 active</Text>
                                    </View>
                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Last Diagnostic</Text>
                                        <Text style={styles.detailValue}>2 min ago</Text>
                                    </View>

                                    <View style={styles.vehicleActions}>
                                        <TouchableOpacity
                                            style={styles.vehicleAction}
                                            onPress={() => handleAction('diagnose', vehicle)}
                                        >
                                            <Text style={styles.vehicleActionText}>🔍 Diagnose</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.vehicleAction}
                                            onPress={() => handleAction('logs', vehicle)}
                                        >
                                            <Text style={styles.vehicleActionText}>📋 Logs</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={[styles.vehicleAction, styles.healAction]}
                                            onPress={() => handleAction('heal', vehicle)}
                                        >
                                            <Text style={[styles.vehicleActionText, { color: COLORS.success }]}>🔧 Heal</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )}
                        </GlassCard>
                    </TouchableOpacity>
                ))}

                <View style={styles.bottomSpacing} />
            </ScrollView>

            {/* Action Modal */}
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
                                    <Text style={styles.processingText}>Processing...</Text>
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

            {/* Connect Vehicle Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={connectModalVisible}
                onRequestClose={() => setConnectModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>🔗 Connect Vehicle</Text>
                            <TouchableOpacity onPress={() => setConnectModalVisible(false)}>
                                <Text style={styles.modalClose}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        {connectionStep === 'input' && (
                            <View style={styles.connectContent}>
                                <Text style={styles.connectInstructions}>
                                    Enter the 6-digit pairing code displayed on your vehicle's OBD-II NeuroDrive module.
                                </Text>

                                <View style={styles.securityInfo}>
                                    <Text style={styles.securityIcon}>🔒</Text>
                                    <Text style={styles.securityText}>
                                        Secure TLS-encrypted connection. Code expires in 5 minutes.
                                    </Text>
                                </View>

                                <TextInput
                                    style={styles.codeInput}
                                    placeholder="000000"
                                    placeholderTextColor={COLORS.textMuted}
                                    value={connectionCode}
                                    onChangeText={setConnectionCode}
                                    keyboardType="number-pad"
                                    maxLength={6}
                                    textAlign="center"
                                />

                                <Text style={styles.codeHint}>
                                    Demo codes: 123456, 654321, 111111
                                </Text>

                                <TouchableOpacity
                                    style={[styles.verifyButton, connectionCode.length < 6 && styles.buttonDisabled]}
                                    onPress={handleVerifyCode}
                                    disabled={connectionCode.length < 6}
                                >
                                    <LinearGradient
                                        colors={connectionCode.length >= 6 ? COLORS.gradient.primary : ['#333', '#333']}
                                        style={styles.modalButtonGradient}
                                    >
                                        <Text style={styles.modalButtonText}>Verify & Connect</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        )}

                        {connectionStep === 'connecting' && (
                            <View style={styles.processingContainer}>
                                <ActivityIndicator size="large" color={COLORS.primary} />
                                <Text style={styles.processingText}>Establishing secure connection...</Text>
                                <Text style={styles.processingSubtext}>Verifying OBD-II module authenticity</Text>
                            </View>
                        )}

                        {connectionStep === 'success' && (
                            <View style={styles.successContainer}>
                                <Text style={styles.successIcon}>✅</Text>
                                <Text style={styles.successTitle}>Vehicle Connected!</Text>
                                <Text style={styles.successText}>
                                    NeuroDrive module authenticated successfully. Your vehicle is now being monitored with edge AI diagnostics.
                                </Text>

                                <View style={styles.successDetails}>
                                    <Text style={styles.successDetailLabel}>Connection ID:</Text>
                                    <Text style={styles.successDetailValue}>ND-{connectionCode}-{Date.now().toString().slice(-4)}</Text>
                                </View>
                                <View style={styles.successDetails}>
                                    <Text style={styles.successDetailLabel}>Encryption:</Text>
                                    <Text style={styles.successDetailValue}>TLS 1.3 / AES-256</Text>
                                </View>
                                <View style={styles.successDetails}>
                                    <Text style={styles.successDetailLabel}>Protocol:</Text>
                                    <Text style={styles.successDetailValue}>SecOC Authenticated</Text>
                                </View>

                                <TouchableOpacity
                                    style={styles.modalButton}
                                    onPress={() => setConnectModalVisible(false)}
                                >
                                    <LinearGradient
                                        colors={COLORS.gradient.accent}
                                        style={styles.modalButtonGradient}
                                    >
                                        <Text style={styles.modalButtonText}>Done</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        )}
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
    addButton: { padding: SPACING.sm, backgroundColor: COLORS.primary + '20', borderRadius: RADIUS.md, width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
    addText: { fontSize: 24, color: COLORS.primary, fontWeight: '600' },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    overviewCard: { marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    overviewTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, textAlign: 'center' },
    overviewStats: { flexDirection: 'row', justifyContent: 'space-around' },
    overviewStat: { alignItems: 'center' },
    overviewValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    overviewLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 4 },
    connectBanner: { marginBottom: SPACING.xl, ...SHADOWS.medium },
    connectGradient: { flexDirection: 'row', alignItems: 'center', padding: SPACING.lg, borderRadius: RADIUS.lg },
    connectIcon: { fontSize: 28, marginRight: SPACING.md },
    connectTextContainer: { flex: 1 },
    connectTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text },
    connectSubtitle: { fontSize: FONTS.sizes.sm, color: 'rgba(255,255,255,0.7)' },
    connectArrow: { fontSize: 20, color: COLORS.text },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    vehicleCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    vehicleCardSelected: { borderColor: COLORS.primary, borderWidth: 1 },
    vehicleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    vehicleLeft: { flexDirection: 'row', alignItems: 'center' },
    vehicleIcon: { fontSize: 28, marginRight: SPACING.md },
    vehicleName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: SPACING.xs },
    statusText: { fontSize: FONTS.sizes.xs, fontWeight: '600' },
    vehicleRight: { alignItems: 'flex-end' },
    healthValue: { fontSize: FONTS.sizes.xl, fontWeight: '700' },
    healthLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    vehicleDetails: { marginTop: SPACING.lg, paddingTop: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.glassBorder },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
    detailLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    detailValue: { fontSize: FONTS.sizes.sm, color: COLORS.text, fontWeight: '500' },
    vehicleActions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: SPACING.md },
    vehicleAction: { backgroundColor: COLORS.glass, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.glassBorder },
    healAction: { borderColor: COLORS.success + '50', backgroundColor: COLORS.success + '15' },
    vehicleActionText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
    bottomSpacing: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: COLORS.surface, borderTopLeftRadius: RADIUS.xxl, borderTopRightRadius: RADIUS.xxl, padding: SPACING.xl, maxHeight: '85%' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
    modalTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    modalClose: { fontSize: 24, color: COLORS.textMuted, padding: SPACING.sm },
    modalScroll: { maxHeight: 400 },
    processingContainer: { alignItems: 'center', padding: SPACING.xxl },
    processingText: { color: COLORS.textSecondary, marginTop: SPACING.md, fontSize: FONTS.sizes.md },
    processingSubtext: { color: COLORS.textMuted, marginTop: SPACING.sm, fontSize: FONTS.sizes.sm },
    modalText: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, lineHeight: 24, fontFamily: 'monospace' },
    modalButton: { marginTop: SPACING.lg },
    modalButtonGradient: { padding: SPACING.md, borderRadius: RADIUS.lg, alignItems: 'center' },
    modalButtonText: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.background },
    connectContent: { paddingVertical: SPACING.md },
    connectInstructions: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, lineHeight: 22, marginBottom: SPACING.lg, textAlign: 'center' },
    securityInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.success + '15', padding: SPACING.md, borderRadius: RADIUS.lg, marginBottom: SPACING.xl },
    securityIcon: { fontSize: 20, marginRight: SPACING.sm },
    securityText: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.success },
    codeInput: { backgroundColor: COLORS.surfaceLight, borderRadius: RADIUS.lg, padding: SPACING.lg, fontSize: 32, color: COLORS.text, fontWeight: '700', letterSpacing: 8, borderWidth: 2, borderColor: COLORS.glassBorder, marginBottom: SPACING.md },
    codeHint: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginBottom: SPACING.xl },
    verifyButton: { marginTop: SPACING.md },
    buttonDisabled: { opacity: 0.5 },
    successContainer: { alignItems: 'center', paddingVertical: SPACING.lg },
    successIcon: { fontSize: 60, marginBottom: SPACING.md },
    successTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.success, marginBottom: SPACING.sm },
    successText: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.xl },
    successDetails: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    successDetailLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    successDetailValue: { fontSize: FONTS.sizes.sm, color: COLORS.text, fontWeight: '600' },
});

export default FleetMonitorScreen;
