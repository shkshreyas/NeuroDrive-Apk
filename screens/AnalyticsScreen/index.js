import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS } from '../../theme';
import { VEHICLE_METRICS, HARDWARE_PLATFORMS, COMPLIANCE_STANDARDS } from '../../constants';
import GlassCard from '../../components/GlassCard';

const { width } = Dimensions.get('window');

const AnalyticsScreen = ({ navigation }) => {
    const performanceData = [
        { label: 'Baseline', value: 350, color: COLORS.textMuted },
        { label: 'NeuroDrive', value: 38, color: COLORS.primary },
    ];

    const comparisonData = [
        { metric: 'Detection Latency', baseline: '350ms', neurodrive: '38ms', improvement: '-89%' },
        { metric: 'Isolation Accuracy', baseline: '75%', neurodrive: '92%', improvement: '+17pts' },
        { metric: 'Annual Downtime', baseline: '10 h/yr', neurodrive: '6 h/yr', improvement: '-40%' },
        { metric: 'Maintenance Cost', baseline: '$1,200', neurodrive: '$900', improvement: '-25%' },
    ];

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>📊 Analytics</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.heroCard}>
                    <Text style={styles.heroTitle}>Performance Results</Text>
                    <Text style={styles.heroSubtitle}>HIL Testing & Field Pilot Validation</Text>

                    <View style={styles.latencyComparison}>
                        <View style={styles.barContainer}>
                            <Text style={styles.barLabel}>Cloud-Based</Text>
                            <View style={styles.barWrapper}>
                                <View style={[styles.bar, { width: '100%', backgroundColor: COLORS.textMuted }]} />
                            </View>
                            <Text style={styles.barValue}>350ms</Text>
                        </View>
                        <View style={styles.barContainer}>
                            <Text style={styles.barLabel}>NeuroDrive</Text>
                            <View style={styles.barWrapper}>
                                <LinearGradient
                                    colors={COLORS.gradient.primary}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={[styles.bar, { width: '11%' }]}
                                />
                            </View>
                            <Text style={[styles.barValue, { color: COLORS.primary }]}>38ms</Text>
                        </View>
                    </View>

                    <View style={styles.improvementBadge}>
                        <Text style={styles.improvementText}>89% Faster Detection</Text>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Performance Comparison</Text>
                <GlassCard style={styles.tableCard}>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Metric</Text>
                        <Text style={styles.tableHeaderCell}>Baseline</Text>
                        <Text style={styles.tableHeaderCell}>NeuroDrive</Text>
                        <Text style={styles.tableHeaderCell}>Δ</Text>
                    </View>
                    {comparisonData.map((row, index) => (
                        <View key={index} style={styles.tableRow}>
                            <Text style={[styles.tableCell, { flex: 2 }]}>{row.metric}</Text>
                            <Text style={[styles.tableCell, { color: COLORS.textMuted }]}>{row.baseline}</Text>
                            <Text style={[styles.tableCell, { color: COLORS.primary }]}>{row.neurodrive}</Text>
                            <Text style={[styles.tableCell, { color: COLORS.success }]}>{row.improvement}</Text>
                        </View>
                    ))}
                </GlassCard>

                <Text style={styles.sectionTitle}>Hardware Scalability</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.platformsScroll}>
                    {HARDWARE_PLATFORMS.map((platform) => (
                        <GlassCard key={platform.id} style={[styles.platformCard, { borderColor: platform.color }]}>
                            <Text style={[styles.platformName, { color: platform.color }]}>{platform.name}</Text>
                            <Text style={styles.platformTops}>{platform.tops}</Text>
                            <Text style={styles.platformUseCase}>{platform.useCase}</Text>
                        </GlassCard>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>Compliance & Certification</Text>
                <View style={styles.complianceGrid}>
                    {COMPLIANCE_STANDARDS.map((standard) => (
                        <GlassCard key={standard.id} style={styles.complianceCard}>
                            <Text style={styles.complianceName}>{standard.name}</Text>
                            <Text style={styles.complianceLevel}>{standard.level}</Text>
                            <View style={[
                                styles.complianceStatus,
                                { backgroundColor: standard.status === 'Compliant' ? COLORS.success : COLORS.warning }
                            ]}>
                                <Text style={styles.complianceStatusText}>{standard.status}</Text>
                            </View>
                        </GlassCard>
                    ))}
                </View>

                <GlassCard style={styles.marketCard}>
                    <Text style={styles.marketTitle}>📈 Market Opportunity</Text>
                    <View style={styles.marketStats}>
                        <View style={styles.marketStat}>
                            <Text style={styles.marketValue}>$4.8B</Text>
                            <Text style={styles.marketLabel}>2024 Market</Text>
                        </View>
                        <View style={styles.marketArrow}>
                            <Text style={styles.marketArrowText}>→</Text>
                        </View>
                        <View style={styles.marketStat}>
                            <Text style={[styles.marketValue, { color: COLORS.success }]}>$186.4B</Text>
                            <Text style={styles.marketLabel}>2034 Projected</Text>
                        </View>
                    </View>
                    <Text style={styles.marketCagr}>42.8% CAGR</Text>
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
    headerTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    content: { padding: SPACING.lg },
    heroCard: { marginBottom: SPACING.xl, backgroundColor: COLORS.surfaceLight },
    heroTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
    heroSubtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.lg },
    latencyComparison: { marginBottom: SPACING.lg },
    barContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
    barLabel: { width: 80, fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
    barWrapper: { flex: 1, height: 20, backgroundColor: COLORS.glass, borderRadius: 10, marginHorizontal: SPACING.sm, overflow: 'hidden' },
    bar: { height: '100%', borderRadius: 10 },
    barValue: { width: 50, fontSize: FONTS.sizes.sm, color: COLORS.text, fontWeight: '600', textAlign: 'right' },
    improvementBadge: { alignSelf: 'center', backgroundColor: `${COLORS.primary}20`, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.full },
    improvementText: { color: COLORS.primary, fontWeight: '700', fontSize: FONTS.sizes.md },
    sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
    tableCard: { marginBottom: SPACING.xl, padding: 0, backgroundColor: COLORS.surfaceLight },
    tableHeader: { flexDirection: 'row', padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    tableHeaderCell: { flex: 1, fontSize: FONTS.sizes.xs, color: COLORS.textMuted, fontWeight: '600' },
    tableRow: { flexDirection: 'row', padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
    tableCell: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.text },
    platformsScroll: { marginBottom: SPACING.xl },
    platformCard: { width: 130, marginRight: SPACING.md, alignItems: 'center', borderWidth: 1, padding: SPACING.md },
    platformName: { fontSize: FONTS.sizes.sm, fontWeight: '700', marginBottom: 4 },
    platformTops: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text },
    platformUseCase: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginTop: 4 },
    complianceGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: SPACING.xl },
    complianceCard: { width: '48%', marginBottom: SPACING.md, alignItems: 'center' },
    complianceName: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
    complianceLevel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    complianceStatus: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.sm },
    complianceStatusText: { fontSize: FONTS.sizes.xs, color: COLORS.text, fontWeight: '600' },
    marketCard: { backgroundColor: `${COLORS.success}10`, borderColor: `${COLORS.success}30` },
    marketTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, textAlign: 'center' },
    marketStats: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.sm },
    marketStat: { alignItems: 'center' },
    marketValue: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.text },
    marketLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
    marketArrow: { marginHorizontal: SPACING.lg },
    marketArrowText: { fontSize: 24, color: COLORS.textMuted },
    marketCagr: { textAlign: 'center', fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.success },
    bottomSpacing: { height: 100 },
});

export default AnalyticsScreen;
