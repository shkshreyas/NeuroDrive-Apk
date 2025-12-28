import React, { useState, useEffect, useRef } from 'react';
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
import GlassCard from '../../components/GlassCard';

const { width } = Dimensions.get('window');

const LiveDataScreen = ({ navigation }) => {
    const [sensorData, setSensorData] = useState({
        temperature: 45,
        voltage: 12.6,
        rpm: 0,
        speed: 0,
        batteryLevel: 87,
        cpuLoad: 12,
        memoryUsage: 68,
        networkLatency: 38,
    });

    const [ecuStatus, setEcuStatus] = useState([
        { id: 'ADAS', name: 'ADAS Controller', status: 'active', load: 45 },
        { id: 'BMS', name: 'Battery Management', status: 'active', load: 32 },
        { id: 'VCU', name: 'Vehicle Control Unit', status: 'active', load: 28 },
        { id: 'TCU', name: 'Telematics Control', status: 'active', load: 15 },
    ]);

    const [canBusMessages, setCanBusMessages] = useState([]);
    const [serverTime, setServerTime] = useState(new Date().toLocaleTimeString('en-IN'));
    const intervalRef = useRef(null);

    useEffect(() => {
        // Real-time sensor data simulation
        intervalRef.current = setInterval(() => {
            updateSensorData();
            addCanBusMessage();
            setServerTime(new Date().toLocaleTimeString('en-IN'));
        }, 1500);

        return () => {
            clearInterval(intervalRef.current);
        };
    }, []);

    const updateSensorData = () => {
        setSensorData(prev => ({
            temperature: Math.min(85, Math.max(30, prev.temperature + (Math.random() - 0.5) * 5)),
            voltage: Math.min(14.5, Math.max(11.5, prev.voltage + (Math.random() - 0.5) * 0.3)),
            rpm: Math.floor(Math.random() * 100),
            speed: Math.floor(Math.random() * 5),
            batteryLevel: Math.max(0, Math.min(100, prev.batteryLevel - Math.random() * 0.1)),
            cpuLoad: Math.min(100, Math.max(5, prev.cpuLoad + (Math.random() - 0.5) * 10)),
            memoryUsage: Math.min(100, Math.max(50, prev.memoryUsage + (Math.random() - 0.5) * 5)),
            networkLatency: Math.min(100, Math.max(20, prev.networkLatency + (Math.random() - 0.5) * 15)),
        }));

        setEcuStatus(prev => prev.map(ecu => ({
            ...ecu,
            load: Math.min(100, Math.max(10, ecu.load + (Math.random() - 0.5) * 20)),
        })));
    };

    const addCanBusMessage = () => {
        const messageTypes = ['0x100', '0x200', '0x300', '0x400', '0x500', '0x600'];
        const newMsg = {
            id: Date.now(),
            msgId: messageTypes[Math.floor(Math.random() * messageTypes.length)],
            data: Array.from({ length: 8 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()).join(' '),
            time: new Date().toLocaleTimeString('en-IN'),
        };

        setCanBusMessages(prev => [newMsg, ...prev.slice(0, 9)]);
    };

    const getLoadColor = (load) => {
        if (load > 80) return COLORS.error;
        if (load > 60) return COLORS.warning;
        return COLORS.success;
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
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>📡 Live Data Stream</Text>
                    <View style={styles.liveIndicator}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveText}>LIVE</Text>
                    </View>
                </View>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.timeCard}>
                    <Text style={styles.timeLabel}>🕐 System Time</Text>
                    <Text style={styles.timeValue}>{serverTime}</Text>
                    <Text style={styles.timeZone}>Asia/Kolkata (IST)</Text>
                </GlassCard>

                <Text style={styles.sectionTitle}>🌡️ Vehicle Sensors</Text>
                <View style={styles.sensorsGrid}>
                    <GlassCard style={styles.sensorCard}>
                        <Text style={styles.sensorIcon}>🌡️</Text>
                        <Text style={styles.sensorValue}>{sensorData.temperature.toFixed(1)}°C</Text>
                        <Text style={styles.sensorLabel}>Temperature</Text>
                    </GlassCard>
                    <GlassCard style={styles.sensorCard}>
                        <Text style={styles.sensorIcon}>⚡</Text>
                        <Text style={styles.sensorValue}>{sensorData.voltage.toFixed(1)}V</Text>
                        <Text style={styles.sensorLabel}>Voltage</Text>
                    </GlassCard>
                    <GlassCard style={styles.sensorCard}>
                        <Text style={styles.sensorIcon}>🔋</Text>
                        <Text style={styles.sensorValue}>{sensorData.batteryLevel.toFixed(0)}%</Text>
                        <Text style={styles.sensorLabel}>Battery</Text>
                    </GlassCard>
                    <GlassCard style={styles.sensorCard}>
                        <Text style={styles.sensorIcon}>📶</Text>
                        <Text style={[styles.sensorValue, { color: getLoadColor(sensorData.networkLatency) }]}>
                            {sensorData.networkLatency.toFixed(0)}ms
                        </Text>
                        <Text style={styles.sensorLabel}>Latency</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>🧠 NeuroDrive Edge AI</Text>
                <GlassCard style={styles.edgeCard}>
                    <View style={styles.edgeRow}>
                        <View style={styles.edgeStat}>
                            <Text style={[styles.edgeValue, { color: getLoadColor(sensorData.cpuLoad) }]}>
                                {sensorData.cpuLoad.toFixed(0)}%
                            </Text>
                            <Text style={styles.edgeLabel}>CPU Load</Text>
                            <View style={styles.progressBar}>
                                <View style={[styles.progressFill, {
                                    width: `${sensorData.cpuLoad}%`,
                                    backgroundColor: getLoadColor(sensorData.cpuLoad)
                                }]} />
                            </View>
                        </View>
                        <View style={styles.edgeStat}>
                            <Text style={[styles.edgeValue, { color: getLoadColor(sensorData.memoryUsage) }]}>
                                {sensorData.memoryUsage.toFixed(0)}%
                            </Text>
                            <Text style={styles.edgeLabel}>Memory</Text>
                            <View style={styles.progressBar}>
                                <View style={[styles.progressFill, {
                                    width: `${sensorData.memoryUsage}%`,
                                    backgroundColor: getLoadColor(sensorData.memoryUsage)
                                }]} />
                            </View>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>💻 ECU Status</Text>
                {ecuStatus.map((ecu) => (
                    <GlassCard key={ecu.id} style={styles.ecuCard}>
                        <View style={styles.ecuRow}>
                            <View style={styles.ecuLeft}>
                                <View style={[styles.ecuDot, { backgroundColor: ecu.status === 'active' ? COLORS.success : COLORS.error }]} />
                                <View>
                                    <Text style={styles.ecuName}>{ecu.name}</Text>
                                    <Text style={styles.ecuId}>{ecu.id}</Text>
                                </View>
                            </View>
                            <View style={styles.ecuRight}>
                                <Text style={[styles.ecuLoad, { color: getLoadColor(ecu.load) }]}>{ecu.load.toFixed(0)}%</Text>
                            </View>
                        </View>
                    </GlassCard>
                ))}

                <Text style={styles.sectionTitle}>📡 CAN Bus Messages</Text>
                <GlassCard style={styles.canCard}>
                    {canBusMessages.length === 0 ? (
                        <Text style={styles.canEmpty}>Waiting for messages...</Text>
                    ) : (
                        canBusMessages.map((msg) => (
                            <View key={msg.id} style={styles.canRow}>
                                <Text style={styles.canId}>{msg.msgId}</Text>
                                <Text style={styles.canData}>{msg.data}</Text>
                                <Text style={styles.canTime}>{msg.time}</Text>
                            </View>
                        ))
                    )}
                </GlassCard>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    backButton: { padding: SPACING.sm },
    backText: { fontSize: 24, color: COLORS.text },
    headerCenter: { alignItems: 'center' },
    headerTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text },
    liveIndicator: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.error, marginRight: 6 },
    liveText: { fontSize: FONTS.sizes.xs, color: COLORS.error, fontWeight: '700' },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    timeCard: { marginBottom: SPACING.lg, alignItems: 'center', backgroundColor: COLORS.surfaceLight },
    timeLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
    timeValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.primary },
    timeZone: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: SPACING.xs },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, marginTop: SPACING.md },
    sensorsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    sensorCard: { width: '48%', marginBottom: SPACING.md, alignItems: 'center' },
    sensorIcon: { fontSize: 24, marginBottom: SPACING.sm },
    sensorValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    sensorLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 4 },
    edgeCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    edgeRow: { flexDirection: 'row', justifyContent: 'space-around' },
    edgeStat: { alignItems: 'center', width: '45%' },
    edgeValue: { fontSize: FONTS.sizes.xxl, fontWeight: '700' },
    edgeLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    progressBar: { width: '100%', height: 6, backgroundColor: COLORS.glass, borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 3 },
    ecuCard: { marginBottom: SPACING.sm, backgroundColor: COLORS.surfaceLight },
    ecuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    ecuLeft: { flexDirection: 'row', alignItems: 'center' },
    ecuDot: { width: 10, height: 10, borderRadius: 5, marginRight: SPACING.md },
    ecuName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    ecuId: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
    ecuRight: {},
    ecuLoad: { fontSize: FONTS.sizes.lg, fontWeight: '700' },
    canCard: { backgroundColor: COLORS.surfaceLight, maxHeight: 200 },
    canEmpty: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, textAlign: 'center' },
    canRow: { flexDirection: 'row', paddingVertical: SPACING.xs, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    canId: { width: 50, fontSize: FONTS.sizes.xs, color: COLORS.primary, fontFamily: 'monospace' },
    canData: { flex: 1, fontSize: FONTS.sizes.xs, color: COLORS.text, fontFamily: 'monospace' },
    canTime: { width: 70, fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'right' },
    bottomSpacing: { height: 100 },
});

export default LiveDataScreen;
