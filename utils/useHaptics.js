import { useEffect, useState, useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import StorageService from '../services/StorageService';

/**
 * Custom hook for handling haptic feedback that respects user settings
 * Usage: const { triggerHaptic, triggerNotification, triggerSelection } = useHaptics();
 */
export const useHaptics = () => {
    const [hapticsEnabled, setHapticsEnabled] = useState(true);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        const settings = await StorageService.getSettings();
        setHapticsEnabled(settings.haptics !== false);
    };

    const triggerHaptic = useCallback((style = Haptics.ImpactFeedbackStyle.Medium) => {
        if (hapticsEnabled) {
            Haptics.impactAsync(style);
        }
    }, [hapticsEnabled]);

    const triggerNotification = useCallback((type = Haptics.NotificationFeedbackType.Success) => {
        if (hapticsEnabled) {
            Haptics.notificationAsync(type);
        }
    }, [hapticsEnabled]);

    const triggerSelection = useCallback(() => {
        if (hapticsEnabled) {
            Haptics.selectionAsync();
        }
    }, [hapticsEnabled]);

    return {
        hapticsEnabled,
        triggerHaptic,
        triggerNotification,
        triggerSelection,
        // Provide convenience methods
        light: () => triggerHaptic(Haptics.ImpactFeedbackStyle.Light),
        medium: () => triggerHaptic(Haptics.ImpactFeedbackStyle.Medium),
        heavy: () => triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy),
        success: () => triggerNotification(Haptics.NotificationFeedbackType.Success),
        warning: () => triggerNotification(Haptics.NotificationFeedbackType.Warning),
        error: () => triggerNotification(Haptics.NotificationFeedbackType.Error),
    };
};

export default useHaptics;
