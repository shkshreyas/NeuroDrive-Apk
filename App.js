import React, { useEffect, useState } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './navigation/AppNavigator';
import StorageService from './services/StorageService';

LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
    'Sending `onAnimatedValueUpdate` with no listeners registered',
]);

export default function App() {
    const [isReady, setIsReady] = useState(false);
    const [startScreen, setStartScreen] = useState('Splash');

    useEffect(() => {
        const init = async () => {
            try {
                const onboardingComplete = await StorageService.isOnboardingComplete();
                if (onboardingComplete) {
                    setStartScreen('Main');
                }
            } catch (error) {
                console.error('Init error:', error);
            } finally {
                setIsReady(true);
            }
        };

        init();
    }, []);

    if (!isReady) {
        return null;
    }

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar barStyle="light-content" backgroundColor="#0A0E21" />
            <AppNavigator initialRoute={startScreen} />
        </GestureHandlerRootView>
    );
}
