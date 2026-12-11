
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

export default function SplashScreen() {
  const router = useRouter();
  const { token, user, loading } = useAuth();

  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);

  useEffect(() => {
    logoOpacity.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });

    logoScale.value = withSequence(
      withTiming(1.1, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      }),
      withTiming(1.0, {
        duration: 400,
        easing: Easing.inOut(Easing.ease),
      })
    );

    textOpacity.value = withDelay(
      400,
      withTiming(1, { duration: 600 })
    );

    textTranslateY.value = withDelay(
      400,
      withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      })
    );

    const timer = setTimeout(async () => {
      if (loading) return;

      const storedOnboarding = await AsyncStorage.getItem(
        'onboarding_complete'
      );

      const onboardingComplete =
        typeof user?.onboardingComplete === 'boolean'
          ? user.onboardingComplete
          : storedOnboarding === 'true';

      if (!token) {
        router.replace('/auth/login');
      } else if (!onboardingComplete) {
        const nextOnboardingRoute =
          user?.userType === 'smoker'
            ? '/onboarding/smoker-questionnaire'
            : user?.userType === 'non-smoker'
              ? '/onboarding/fitness-questionnaire'
              : '/onboarding/smoking-status';

        router.replace(nextOnboardingRoute as any);
      } else {
        await AsyncStorage.setItem(
          'onboarding_complete',
          'true'
        );
        router.replace('/(tabs)');
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [loading, token, user]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0F', '#12121A', '#0A0A0F']}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        style={[styles.brandContainer, logoAnimatedStyle]}
      >
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoBadge}
        >
          <Text style={styles.logoText}>NJ</Text>
        </LinearGradient>
      </Animated.View>

      <Animated.View
        style={[styles.textContainer, textAnimatedStyle]}
      >
        <Text style={styles.appName}>
          Navjivan <Text style={styles.appSubName}>× LastPuff</Text>
        </Text>

        <Text style={styles.tagline}>
          Break Free • Reclaim Vitality • Live Empowered
        </Text>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>
          Your Journey to a Better Life
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logoBadge: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.primary,
  },
  logoText: {
    color: COLORS.bg,
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1,
  },
  textContainer: {
    alignItems: 'center',
  },
  appName: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: SPACING.xs,
  },
  appSubName: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 24,
  },
  tagline: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    alignItems: 'center',
  },
  versionText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
});
