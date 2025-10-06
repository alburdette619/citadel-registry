import { useAssets } from 'expo-asset';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { rickAndMortyPalette } from '../constants/colors';

interface LoadingIndicatorProps {
    size?: number;
}

const SIZE = 150;

// Timings tuned to feel close to the show portal effect.
const SPIN_MS = 2300;
const SCALE_MS = 1300;
const WOBBLE_MS = 1200;
const GLOW_MS = 900;

export const LoadingIndicator = ({ size = SIZE }: LoadingIndicatorProps) => {
    const glowSize = size / 3;

    const [loadingImage] = useAssets(require('../../assets/loading-portal.png'));

    // Core motion
    const spin = useSharedValue(0);
    const wobble = useSharedValue(0);
    const scale = useSharedValue(1);
    const glow = useSharedValue(0.6);

    useEffect(() => {
        // Spin
        spin.value = withRepeat(
            withTiming(360, { duration: SPIN_MS, easing: Easing.linear }),
            -1,
            false
        );
        // Gentle wobble
        wobble.value = withRepeat(
            withTiming(5.5, { duration: WOBBLE_MS, easing: Easing.inOut(Easing.quad) }),
            -1,
            true
        );
        // Breathing pulse
        scale.value = withRepeat(
            withTiming(1.02, { duration: SCALE_MS, easing: Easing.inOut(Easing.quad) }),
            -1,
            true
        );
        // Glow pulse
        glow.value = withRepeat(
            withTiming(0.9, { duration: GLOW_MS, easing: Easing.inOut(Easing.quad) }),
            -1,
            true
        );
    }, [spin, wobble, scale, glow]);

    const containerStyle = useAnimatedStyle(() => ({
        transform: [
            { rotateZ: `${(spin.value + wobble.value) % 360}deg` },
            { scale: scale.value },
        ],
    }));

    const glowStyle = useAnimatedStyle(() => ({
        opacity: glow.value,
        transform: [{ scale: scale.value * 1.06 }],
    }));

    if (!loadingImage || loadingImage.length === 0) {
        return <ActivityIndicator color={rickAndMortyPalette.portalGreen} />;
    }

    const uri = loadingImage[0].uri;

    return (
        <Animated.View style={styles.root} pointerEvents="none" testID="loading-indicator">
            <Animated.View style={[styles.spinner, containerStyle]}>
                <Animated.Image
                    source={{ uri }}
                    style={[styles.glowImage, {
                        width: size + glowSize,
                        height: size + glowSize,
                    }, glowStyle]}
                    blurRadius={16}
                    resizeMode="contain"
                />
                <Animated.Image
                    source={{ uri }}
                    style={{ width: size, height: size }}
                    resizeMode="contain"
                    accessibilityIgnoresInvertColors
                />
            </Animated.View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    root: {
        justifyContent: 'center', alignItems: 'center',
        overflow: 'visible',
    },
    spinner: {
        justifyContent: 'center', alignItems: 'center',
    },
    glowImage: {
        position: 'absolute',
        tintColor: rickAndMortyPalette.portalGreen,
    },
});
