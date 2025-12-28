import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING } from '../../theme';
import { APP_NAME, APP_TAGLINE } from '../../constants';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.5)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 4,
                    tension: 40,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        const timer = setTimeout(() => {
            navigation.replace('Onboarding');
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <LinearGradient
            colors={[COLORS.background, '#0D1526', COLORS.background]}
            style={styles.container}
        >
            <View style={styles.content}>
                <Animated.View
                    style={[
                        styles.logoContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ scale: scaleAnim }],
                        },
                    ]}
                >
                    <Animated.View style={[styles.glowCircle, { transform: [{ scale: pulseAnim }] }]}>
                        <Image
                            source={require('../../assets/logo.png')}
                            style={styles.logoImage}
                            resizeMode="contain"
                        />
                    </Animated.View>
                </Animated.View>

                <Animated.View
                    style={[
                        styles.textContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    <Text style={styles.appName}>{APP_NAME}</Text>
                    <Text style={styles.tagline}>{APP_TAGLINE}</Text>
                </Animated.View>

                <Animated.View style={[styles.techBadges, { opacity: fadeAnim }]}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>ASIL-B</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>Edge AI</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>38ms</Text>
                    </View>
                </Animated.View>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
    },
    logoContainer: {
        marginBottom: SPACING.xxl,
    },
    glowCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(0, 217, 255, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 40,
        elevation: 20,
    },
    logoImage: {
        width: 140,
        height: 140,
        borderRadius: 70,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xxl,
    },
    appName: {
        fontSize: FONTS.sizes.display,
        fontWeight: '800',
        color: COLORS.text,
        letterSpacing: 3,
        marginBottom: SPACING.sm,
    },
    tagline: {
        fontSize: FONTS.sizes.md,
        color: COLORS.primary,
        textAlign: 'center',
        fontWeight: '500',
    },
    techBadges: {
        flexDirection: 'row',
        marginBottom: SPACING.xxxl,
    },
    badge: {
        backgroundColor: COLORS.glass,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: 20,
        marginHorizontal: SPACING.xs,
    },
    badgeText: {
        fontSize: FONTS.sizes.xs,
        color: COLORS.primary,
        fontWeight: '600',
    },
});

export default SplashScreen;
