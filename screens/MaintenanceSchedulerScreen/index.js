import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import { MAINTENANCE_SCHEDULE } from '../../constants';
import GlassCard from '../../components/GlassCard';

const MaintenanceSchedulerScreen = ({ navigation }) => {
    const [schedules, setSchedules] = useState(MAINTENANCE_SCHEDULE);

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return COLORS.error;
            case 'medium': return COLORS.warning;
            default: return COLORS.success;
        }
    };

    const handleSchedule = (task) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Alert.alert(
            'Schedule Service',
            `Would you like to schedule "${task.task}"?\n\nEstimated cost: ${task.estimatedCost}\nDue in: ${task.dueIn}`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Schedule', onPress: () => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        Alert.alert('Scheduled!', 'Service appointment has been scheduled. You will receive a reminder.');
                    }
                },
            ]
        );
    };

    return (
        <LinearGradient colors={[COLORS.background, '#0D1526', COLORS.background]} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>📅 Maintenance</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <GlassCard style={styles.healthCard}>
                    <Text style={styles.healthTitle}>Vehicle Health Score</Text>
                    <Text style={styles.healthScore}>94%</Text>
                    <Text style={styles.healthSubtext}>Excellent condition</Text>
                    <View style={styles.healthBar}>
                        <View style={[styles.healthFill, { width: '94%' }]} />
                    </View>
                </GlassCard>

                <View style={styles.statsRow}>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statValue}>{schedules.length}</Text>
                        <Text style={styles.statLabel}>Upcoming</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={[styles.statValue, { color: COLORS.success }]}>12</Text>
                        <Text style={styles.statLabel}>Completed</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statValue}>₹5.4K</Text>
                        <Text style={styles.statLabel}>Est. Cost</Text>
                    </GlassCard>
                </View>

                <Text style={styles.sectionTitle}>🔧 Upcoming Maintenance</Text>

                {schedules.map((item) => (
                    <TouchableOpacity key={item.id} onPress={() => handleSchedule(item)} activeOpacity={0.8}>
                        <GlassCard style={styles.maintenanceCard}>
                            <View style={styles.maintenanceRow}>
                                <View style={styles.maintenanceLeft}>
                                    <Text style={styles.maintenanceTask}>{item.task}</Text>
                                    <Text style={styles.maintenanceDue}>Due in {item.dueIn}</Text>
                                </View>
                                <View style={styles.maintenanceRight}>
                                    <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) + '20' }]}>
                                        <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>
                                            {item.priority.toUpperCase()}
                                        </Text>
                                    </View>
                                    <Text style={styles.maintenanceCost}>{item.estimatedCost}</Text>
                                </View>
                            </View>
                            <View style={styles.scheduleButton}>
                                <Text style={styles.scheduleButtonText}>Schedule Service →</Text>
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}

                <GlassCard style={styles.predictiveCard}>
                    <Text style={styles.predictiveTitle}>🧠 AI Predictions</Text>
                    <Text style={styles.predictiveText}>
                        Based on driving patterns and sensor data, NeuroDrive predicts:
                    </Text>
                    <View style={styles.predictionItem}>
                        <Text style={styles.predictionIcon}>🔋</Text>
                        <Text style={styles.predictionText}>Battery health will drop below 90% in ~18 months</Text>
                    </View>
                    <View style={styles.predictionItem}>
                        <Text style={styles.predictionIcon}>🛞</Text>
                        <Text style={styles.predictionText}>Tire replacement needed in ~8,000 km</Text>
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
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    healthCard: { alignItems: 'center', padding: SPACING.xl, marginBottom: SPACING.lg, backgroundColor: COLORS.surfaceLight },
    healthTitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    healthScore: { fontSize: FONTS.sizes.display, fontWeight: '800', color: COLORS.success },
    healthSubtext: { fontSize: FONTS.sizes.md, color: COLORS.success, marginBottom: SPACING.md },
    healthBar: { width: '100%', height: 8, backgroundColor: COLORS.glass, borderRadius: 4, overflow: 'hidden' },
    healthFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: 4 },
    statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xl },
    statCard: { flex: 1, marginHorizontal: 4, alignItems: 'center' },
    statValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.primary },
    statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    maintenanceCard: { marginBottom: SPACING.md, backgroundColor: COLORS.surfaceLight },
    maintenanceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.md },
    maintenanceLeft: {},
    maintenanceTask: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
    maintenanceDue: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
    maintenanceRight: { alignItems: 'flex-end' },
    priorityBadge: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: RADIUS.sm, marginBottom: 4 },
    priorityText: { fontSize: FONTS.sizes.xs, fontWeight: '600' },
    maintenanceCost: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    scheduleButton: { backgroundColor: COLORS.primary + '20', paddingVertical: SPACING.sm, borderRadius: RADIUS.md, alignItems: 'center' },
    scheduleButtonText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
    predictiveCard: { marginTop: SPACING.lg, backgroundColor: COLORS.primary + '10', borderColor: COLORS.primary + '30' },
    predictiveTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
    predictiveText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.md },
    predictionItem: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm },
    predictionIcon: { fontSize: 16, marginRight: SPACING.sm },
    predictionText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, flex: 1 },
    bottomSpacing: { height: 100 },
});

export default MaintenanceSchedulerScreen;
