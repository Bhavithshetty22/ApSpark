import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  runOnJS,
  Easing,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface SplashScreenProps {
  onFinish: () => void;
}

const { width, height } = Dimensions.get('window');

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  // Animated values
  const bgOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.4);
  const logoOpacity = useSharedValue(0);
  const logoY = useSharedValue(24);
  const glowScale = useSharedValue(0.3);
  const glowOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textY = useSharedValue(12);
  const taglineOpacity = useSharedValue(0);
  const dotScale1 = useSharedValue(0);
  const dotScale2 = useSharedValue(0);
  const dotScale3 = useSharedValue(0);
  const exitOpacity = useSharedValue(1);
  const exitScale = useSharedValue(1);

  useEffect(() => {
    // Step 1: Fade in background
    bgOpacity.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.ease) });

    // Step 2: Glow pulse in
    glowOpacity.value = withDelay(200, withTiming(1, { duration: 600 }));
    glowScale.value = withDelay(200, withSpring(1.2, { damping: 12, stiffness: 80 }));

    // Step 3: Logo bounces in
    logoOpacity.value = withDelay(350, withTiming(1, { duration: 400 }));
    logoScale.value = withDelay(350, withSpring(1, { damping: 10, stiffness: 120 }));
    logoY.value = withDelay(350, withSpring(0, { damping: 14, stiffness: 140 }));

    // Step 4: Name text slides up
    textOpacity.value = withDelay(700, withTiming(1, { duration: 450 }));
    textY.value = withDelay(700, withSpring(0, { damping: 16, stiffness: 140 }));

    // Step 5: Tagline fades in
    taglineOpacity.value = withDelay(1000, withTiming(1, { duration: 400 }));

    // Step 6: Dots pop in
    dotScale1.value = withDelay(1200, withSpring(1, { damping: 10, stiffness: 200 }));
    dotScale2.value = withDelay(1350, withSpring(1, { damping: 10, stiffness: 200 }));
    dotScale3.value = withDelay(1500, withSpring(1, { damping: 10, stiffness: 200 }));

    // Step 7: Exit animation — whole screen scales out + fades
    const exitDelay = 2400;
    exitOpacity.value = withDelay(exitDelay, withTiming(0, { duration: 500, easing: Easing.in(Easing.ease) }));
    exitScale.value = withDelay(
      exitDelay,
      withTiming(1.08, { duration: 500, easing: Easing.in(Easing.ease) }, () => {
        runOnJS(onFinish)();
      })
    );
  }, []);

  const bgStyle = useAnimatedStyle(() => ({ opacity: bgOpacity.value }));
  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: glowScale.value }],
  }));
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }, { translateY: logoY.value }],
  }));
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textY.value }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: taglineOpacity.value }));
  const dot1Style = useAnimatedStyle(() => ({ transform: [{ scale: dotScale1.value }] }));
  const dot2Style = useAnimatedStyle(() => ({ transform: [{ scale: dotScale2.value }] }));
  const dot3Style = useAnimatedStyle(() => ({ transform: [{ scale: dotScale3.value }] }));
  const exitStyle = useAnimatedStyle(() => ({
    opacity: exitOpacity.value,
    transform: [{ scale: exitScale.value }],
  }));

  return (
    <Animated.View style={[styles.container, exitStyle]}>
      {/* Background */}
      <Animated.View style={[StyleSheet.absoluteFillObject, bgStyle]}>
        <LinearGradient
          colors={['#0A0A0E', '#120A10', '#0A0A0E']}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>

      {/* Outer ambient glow */}
      <Animated.View style={[styles.outerGlow, glowStyle]} />

      {/* Center content */}
      <View style={styles.centerContent}>
        {/* Logo mark */}
        <Animated.View style={[styles.logoWrapper, logoStyle]}>
          {/* Inner glow behind logo */}
          <View style={styles.logoGlow} />

          <LinearGradient
            colors={['#FF3B7A', '#D4246B', '#FF6B8A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            {/* Stylized "A" spark logo */}
            <View style={styles.sparkContainer}>
              {/* Left arm */}
              <View style={[styles.sparkArm, styles.sparkArmLeft]} />
              {/* Right arm */}
              <View style={[styles.sparkArm, styles.sparkArmRight]} />
              {/* Center dot / spark */}
              <View style={styles.sparkDot} />
              {/* Top spark accent */}
              <View style={styles.sparkTopAccent} />
            </View>
          </LinearGradient>
        </Animated.View>

        {/* App name */}
        <Animated.View style={textStyle}>
          <Text style={styles.appName}>
            Ap<Text style={styles.appNameHighlight}>Spark</Text>
          </Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.View style={taglineStyle}>
          <Text style={styles.tagline}>Campus connections, redefined.</Text>
        </Animated.View>

        {/* Three dot loader */}
        <View style={styles.dotsRow}>
          <Animated.View style={[styles.dot, dot1Style]} />
          <Animated.View style={[styles.dot, dot2Style]} />
          <Animated.View style={[styles.dot, dot3Style]} />
        </View>
      </View>

      {/* Bottom credit */}
      <Animated.Text style={[styles.bottomCredit, taglineStyle]}>
        AP Shah Institute of Technology
      </Animated.Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerGlow: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: 'rgba(255, 59, 122, 0.06)',
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 100,
  },
  centerContent: {
    alignItems: 'center',
  },

  // Logo
  logoWrapper: {
    width: 100,
    height: 100,
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 28,
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 20,
    position: 'relative',
  },
  logoGlow: {
    ...StyleSheet.absoluteFillObject as any,
    backgroundColor: 'rgba(255, 59, 122, 0.3)',
    borderRadius: 32,
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Spark icon inside logo
  sparkContainer: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  sparkArm: {
    position: 'absolute',
    width: 5,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 3,
  },
  sparkArmLeft: {
    transform: [{ rotate: '-22deg' }, { translateX: -8 }],
    bottom: 4,
  },
  sparkArmRight: {
    transform: [{ rotate: '22deg' }, { translateX: 8 }],
    bottom: 4,
  },
  sparkDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    top: 14,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  sparkTopAccent: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.7)',
    top: 2,
  },

  // Text
  appName: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.5,
    marginBottom: 10,
  },
  appNameHighlight: {
    color: '#FF3B7A',
  },
  tagline: {
    fontSize: 15,
    color: '#5E5E6A',
    fontWeight: '500',
    letterSpacing: 0.2,
    marginBottom: 48,
  },

  // Dots
  dotsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FF3B7A',
    opacity: 0.7,
  },

  // Bottom
  bottomCredit: {
    position: 'absolute',
    bottom: 48,
    fontSize: 12,
    color: '#2E2E38',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
