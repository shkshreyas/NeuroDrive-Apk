import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../theme';
import { GOVERNMENT_SCHEMES } from '../../constants';
import SchemeCard from '../../components/SchemeCard';
import GlassCard from '../../components/GlassCard';

const GovernmentHubScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Business', 'Employment', 'Skill Development', 'Housing', 'Technology'];

    const filteredSchemes = GOVERNMENT_SCHEMES.filter(scheme => {
        const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleSchemePress = (scheme) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        navigation.navigate('SchemeDetail', { scheme });
    };

    const handleCategoryPress = (category) => {
        Haptics.selectionAsync();
        setSelectedCategory(category);
    };

    return (
        <LinearGradient
            colors={[COLORS.background, '#0F1629', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🏛️ Government Hub</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <GlassCard style={styles.introCard}>
                    <Text style={styles.introTitle}>Sarkar ki Schemes Samjho 🇮🇳</Text>
                    <Text style={styles.introText}>
                        Yahan aapko milegi har important government scheme ki puri jankari -
                        simple language mein, bina kisi confusion ke!
                    </Text>
                </GlassCard>

                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search schemes..."
                        placeholderTextColor={COLORS.textMuted}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <Text style={styles.searchIcon}>🔍</Text>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesScroll}
                    contentContainerStyle={styles.categoriesContent}
                >
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryChip,
                                selectedCategory === category && styles.categoryChipActive,
                            ]}
                            onPress={() => handleCategoryPress(category)}
                        >
                            <Text style={[
                                styles.categoryText,
                                selectedCategory === category && styles.categoryTextActive,
                            ]}>
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>
                    {selectedCategory === 'All' ? 'All Schemes' : selectedCategory}
                    <Text style={styles.countText}> ({filteredSchemes.length})</Text>
                </Text>

                {filteredSchemes.map((scheme) => (
                    <SchemeCard
                        key={scheme.id}
                        scheme={scheme}
                        onPress={handleSchemePress}
                    />
                ))}

                {filteredSchemes.length === 0 && (
                    <GlassCard style={styles.emptyCard}>
                        <Text style={styles.emptyEmoji}>🔍</Text>
                        <Text style={styles.emptyText}>Koi scheme nahi mili</Text>
                        <Text style={styles.emptySubtext}>Try different search terms</Text>
                    </GlassCard>
                )}

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    backButton: {
        padding: SPACING.sm,
    },
    backText: {
        fontSize: 24,
        color: COLORS.text,
    },
    headerTitle: {
        fontSize: FONTS.sizes.xl,
        fontWeight: '700',
        color: COLORS.text,
    },
    placeholder: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: SPACING.lg,
    },
    introCard: {
        marginBottom: SPACING.xl,
        backgroundColor: `${COLORS.secondary}15`,
        borderColor: `${COLORS.secondary}30`,
    },
    introTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    introText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        lineHeight: 22,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceLight,
        borderRadius: RADIUS.lg,
        paddingHorizontal: SPACING.lg,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    searchInput: {
        flex: 1,
        paddingVertical: SPACING.md,
        color: COLORS.text,
        fontSize: FONTS.sizes.md,
    },
    searchIcon: {
        fontSize: 18,
    },
    categoriesScroll: {
        marginBottom: SPACING.lg,
    },
    categoriesContent: {
        paddingRight: SPACING.lg,
    },
    categoryChip: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.full,
        marginRight: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    categoryChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    categoryText: {
        fontSize: FONTS.sizes.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    categoryTextActive: {
        color: COLORS.text,
        fontWeight: '700',
    },
    sectionTitle: {
        fontSize: FONTS.sizes.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    countText: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
        fontWeight: '400',
    },
    emptyCard: {
        alignItems: 'center',
        padding: SPACING.xxl,
    },
    emptyEmoji: {
        fontSize: 48,
        marginBottom: SPACING.md,
    },
    emptyText: {
        fontSize: FONTS.sizes.lg,
        color: COLORS.text,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },
    emptySubtext: {
        fontSize: FONTS.sizes.md,
        color: COLORS.textSecondary,
    },
    bottomSpacing: {
        height: 100,
    },
});

export default GovernmentHubScreen;
