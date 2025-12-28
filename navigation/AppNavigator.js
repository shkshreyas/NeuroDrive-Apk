import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, StyleSheet, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { COLORS, FONTS, SPACING } from '../theme';

// Screens
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import DiagnosticsScreen from '../screens/DiagnosticsScreen';
import FleetMonitorScreen from '../screens/FleetMonitorScreen';
import SelfHealingScreen from '../screens/SelfHealingScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import AIDemoScreen from '../screens/AIDemoScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LiveDataScreen from '../screens/LiveDataScreen';
import BatteryMonitorScreen from '../screens/BatteryMonitorScreen';
import AlertCenterScreen from '../screens/AlertCenterScreen';
import TripHistoryScreen from '../screens/TripHistoryScreen';
import MaintenanceSchedulerScreen from '../screens/MaintenanceSchedulerScreen';
import DriverAnalysisScreen from '../screens/DriverAnalysisScreen';
import SecurityDashboardScreen from '../screens/SecurityDashboardScreen';
import RemoteControlScreen from '../screens/RemoteControlScreen';
import EnergyEfficiencyScreen from '../screens/EnergyEfficiencyScreen';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_WIDTH = SCREEN_WIDTH / 4;

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ icon, label, focused }) => (
    <View style={styles.tabIconContainer}>
        {/* Active Indicator Glow */}
        {focused && (
            <View style={styles.activeGlow}>
                <LinearGradient
                    colors={['rgba(0, 217, 255, 0.4)', 'rgba(0, 217, 255, 0)']}
                    style={styles.glowGradient}
                />
            </View>
        )}

        {/* Icon Container */}
        <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
            <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{icon}</Text>
        </View>

        {/* Label - fixed single line */}
        <Text
            style={[styles.tabLabel, focused && styles.tabLabelActive]}
            numberOfLines={1}
            ellipsizeMode="clip"
        >
            {label}
        </Text>

        {/* Active Dot Indicator */}
        {focused && <View style={styles.activeDot} />}
    </View>
);

const CustomTabBar = ({ state, descriptors, navigation }) => {
    return (
        <View style={styles.tabBarWrapper}>
            {/* Blur Background for iOS */}
            {Platform.OS === 'ios' ? (
                <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
                    <View style={styles.tabBarContent}>
                        {state.routes.map((route, index) => {
                            const { options } = descriptors[route.key];
                            const isFocused = state.index === index;

                            const tabConfig = {
                                Home: { icon: '🏠', label: 'Home' },
                                LiveData: { icon: '📡', label: 'Live' },
                                AIDemo: { icon: '🧠', label: 'AI' },
                                Settings: { icon: '⚙️', label: 'Settings' },
                            };

                            const config = tabConfig[route.name] || { icon: '•', label: route.name };

                            return (
                                <View
                                    key={route.key}
                                    style={styles.tabItem}
                                    onTouchEnd={() => {
                                        const event = navigation.emit({
                                            type: 'tabPress',
                                            target: route.key,
                                            canPreventDefault: true,
                                        });
                                        if (!isFocused && !event.defaultPrevented) {
                                            navigation.navigate(route.name);
                                        }
                                    }}
                                >
                                    <TabIcon icon={config.icon} label={config.label} focused={isFocused} />
                                </View>
                            );
                        })}
                    </View>
                </BlurView>
            ) : (
                <LinearGradient
                    colors={['rgba(20, 27, 45, 0.98)', 'rgba(10, 14, 26, 0.99)']}
                    style={styles.androidTabBar}
                >
                    <View style={styles.tabBarContent}>
                        {state.routes.map((route, index) => {
                            const { options } = descriptors[route.key];
                            const isFocused = state.index === index;

                            const tabConfig = {
                                Home: { icon: '🏠', label: 'Home' },
                                LiveData: { icon: '📡', label: 'Live' },
                                AIDemo: { icon: '🧠', label: 'AI' },
                                Settings: { icon: '⚙️', label: 'Settings' },
                            };

                            const config = tabConfig[route.name] || { icon: '•', label: route.name };

                            return (
                                <View
                                    key={route.key}
                                    style={styles.tabItem}
                                    onTouchEnd={() => {
                                        const event = navigation.emit({
                                            type: 'tabPress',
                                            target: route.key,
                                            canPreventDefault: true,
                                        });
                                        if (!isFocused && !event.defaultPrevented) {
                                            navigation.navigate(route.name);
                                        }
                                    }}
                                >
                                    <TabIcon icon={config.icon} label={config.label} focused={isFocused} />
                                </View>
                            );
                        })}
                    </View>

                    {/* Top Border Glow Line */}
                    <LinearGradient
                        colors={['transparent', COLORS.primary, 'transparent']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.topBorderGlow}
                    />
                </LinearGradient>
            )}
        </View>
    );
};

const MainTabs = () => (
    <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
            headerShown: false,
        }}
    >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="LiveData" component={LiveDataScreen} />
        <Tab.Screen name="AIDemo" component={AIDemoScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
);

const AppNavigator = () => (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Diagnostics" component={DiagnosticsScreen} />
            <Stack.Screen name="FleetMonitor" component={FleetMonitorScreen} />
            <Stack.Screen name="SelfHealing" component={SelfHealingScreen} />
            <Stack.Screen name="Analytics" component={AnalyticsScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
            <Stack.Screen name="BatteryMonitor" component={BatteryMonitorScreen} />
            <Stack.Screen name="AlertCenter" component={AlertCenterScreen} />
            <Stack.Screen name="TripHistory" component={TripHistoryScreen} />
            <Stack.Screen name="MaintenanceScheduler" component={MaintenanceSchedulerScreen} />
            <Stack.Screen name="DriverAnalysis" component={DriverAnalysisScreen} />
            <Stack.Screen name="SecurityDashboard" component={SecurityDashboardScreen} />
            <Stack.Screen name="RemoteControl" component={RemoteControlScreen} />
            <Stack.Screen name="EnergyEfficiency" component={EnergyEfficiencyScreen} />
        </Stack.Navigator>
    </NavigationContainer>
);

const styles = StyleSheet.create({
    // Tab Bar Wrapper
    tabBarWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },

    // Blur Container (iOS)
    blurContainer: {
        overflow: 'hidden',
        borderTopWidth: 0.5,
        borderTopColor: 'rgba(0, 217, 255, 0.3)',
    },

    // Android Tab Bar
    androidTabBar: {
        borderTopWidth: 0.5,
        borderTopColor: 'rgba(0, 217, 255, 0.2)',
        overflow: 'hidden',
    },

    // Top Border Glow
    topBorderGlow: {
        position: 'absolute',
        top: 0,
        left: '15%',
        right: '15%',
        height: 1,
        opacity: 0.6,
    },

    // Tab Bar Content
    tabBarContent: {
        flexDirection: 'row',
        height: Platform.OS === 'ios' ? 88 : 75,
        paddingBottom: Platform.OS === 'ios' ? 28 : 12,
        paddingTop: 8,
        alignItems: 'flex-start',
        justifyContent: 'space-around',
    },

    // Individual Tab Item
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minWidth: TAB_WIDTH,
    },

    // Tab Icon Container
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: TAB_WIDTH,
        paddingHorizontal: SPACING.xs,
    },

    // Active Glow Effect
    activeGlow: {
        position: 'absolute',
        top: -15,
        width: 60,
        height: 40,
        alignItems: 'center',
    },

    glowGradient: {
        width: 60,
        height: 40,
        borderRadius: 30,
    },

    // Icon Wrapper
    iconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
    },

    iconWrapperActive: {
        backgroundColor: 'rgba(0, 217, 255, 0.12)',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
    },

    // Tab Emoji
    tabEmoji: {
        fontSize: 22,
        opacity: 0.45,
    },

    tabEmojiActive: {
        opacity: 1,
        transform: [{ scale: 1.1 }],
    },

    // Tab Label - Fixed single line
    tabLabel: {
        fontSize: 11,
        fontWeight: '500',
        color: COLORS.textMuted,
        marginTop: 4,
        textAlign: 'center',
        letterSpacing: 0.2,
        width: '100%',
    },

    tabLabelActive: {
        color: COLORS.primary,
        fontWeight: '700',
        textShadowColor: 'rgba(0, 217, 255, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 6,
    },

    // Active Dot Indicator
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.primary,
        marginTop: 4,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
        elevation: 2,
    },
});

export default AppNavigator;
