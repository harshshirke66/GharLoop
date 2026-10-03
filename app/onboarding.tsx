import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  ScrollView, 
  TouchableOpacity, 
  Animated 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Sparkles, 
  Scan, 
  Users, 
  ArrowRight, 
  Receipt, 
  PackageCheck, 
  Brain,
  CheckCircle2
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { Button } from '../src/components/Button';
import { useHousehold } from '../src/context/HouseholdContext';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    headline: 'Your home remembers.',
    subtitle: 'Keep track of what your family buys, uses, needs and forgets — without maintaining another complicated list.',
    icon: '🧠',
    visualType: 'memory_loop',
  },
  {
    id: '2',
    headline: 'Scan once.\nRemember automatically.',
    subtitle: 'Scan a bill, product or expiry date and let GharLoop organize it into household memory.',
    icon: '🧾',
    visualType: 'scan_pipeline',
  },
  {
    id: '3',
    headline: 'Everyone stays in sync.',
    subtitle: 'Share requests, shopping lists and household updates with your family in real-time.',
    icon: '👨‍👩‍👧',
    visualType: 'family_sync',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { setOnboardingCompleted } = useHousehold();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentIndex + 1) * width, animated: true });
      setCurrentIndex(currentIndex + 1);
    } else {
      finishOnboarding();
    }
  };

  const finishOnboarding = () => {
    setOnboardingCompleted(true);
    router.replace('/(tabs)');
  };

  const renderVisual = (type: string) => {
    if (type === 'memory_loop') {
      return (
        <View style={styles.visualContainer}>
          <View style={styles.brandCircle}>
            <Brain size={44} color={Colors.primary} />
          </View>
          <View style={styles.loopPillsContainer}>
            <View style={[styles.loopPill, { backgroundColor: Colors.primarySoft }]}>
              <Text style={styles.loopPillText}>BUY</Text>
            </View>
            <Text style={styles.loopArrow}>→</Text>
            <View style={[styles.loopPill, { backgroundColor: '#FDF1EB' }]}>
              <Text style={[styles.loopPillText, { color: Colors.attention }]}>REMEMBER</Text>
            </View>
            <Text style={styles.loopArrow}>→</Text>
            <View style={[styles.loopPill, { backgroundColor: '#EFF6FF' }]}>
              <Text style={[styles.loopPillText, { color: Colors.info }]}>USE</Text>
            </View>
            <Text style={styles.loopArrow}>→</Text>
            <View style={[styles.loopPill, { backgroundColor: Colors.successSoft }]}>
              <Text style={[styles.loopPillText, { color: Colors.success }]}>PREDICT</Text>
            </View>
          </View>
        </View>
      );
    }

    if (type === 'scan_pipeline') {
      return (
        <View style={styles.visualContainer}>
          <View style={styles.pipelineRow}>
            <View style={styles.pipelineCard}>
              <Receipt size={24} color={Colors.primary} />
              <Text style={styles.pipelineText}>1. Bill Scan</Text>
            </View>
            <Text style={styles.pipelineArrow}>→</Text>
            <View style={styles.pipelineCard}>
              <PackageCheck size={24} color={Colors.attention} />
              <Text style={styles.pipelineText}>2. Product</Text>
            </View>
            <Text style={styles.pipelineArrow}>→</Text>
            <View style={[styles.pipelineCard, { backgroundColor: Colors.primarySoft }]}>
              <Sparkles size={24} color={Colors.primary} />
              <Text style={[styles.pipelineText, { color: Colors.primaryDark, fontWeight: '700' }]}>
                3. Memory
              </Text>
            </View>
          </View>
          <View style={styles.scanBadge}>
            <CheckCircle2 size={16} color={Colors.success} />
            <Text style={styles.scanBadgeText}>Zero manual spreadsheet entry</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.visualContainer}>
        <View style={styles.familySyncBox}>
          <View style={styles.familyRow}>
            <View style={styles.avatarBubble}>
              <Text style={{ fontSize: 24 }}>👩</Text>
              <Text style={styles.avatarLabel}>Mom</Text>
            </View>
            <View style={styles.syncLine} />
            <View style={[styles.avatarBubble, styles.avatarBubbleHighlight]}>
              <Text style={{ fontSize: 24 }}>👨</Text>
              <Text style={styles.avatarLabel}>Harsh</Text>
            </View>
            <View style={styles.syncLine} />
            <View style={styles.avatarBubble}>
              <Text style={{ fontSize: 24 }}>🧔</Text>
              <Text style={styles.avatarLabel}>Dad</Text>
            </View>
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>
              "Mom added Surf Excel to your D-Mart shopping list."
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header & Skip */}
      <View style={styles.topBar}>
        <View style={styles.logoRow}>
          <Text style={styles.brandTitle}>GHARLOOP</Text>
        </View>
        <TouchableOpacity onPress={finishOnboarding} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        style={styles.slidesScroll}
      >
        {SLIDES.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            {renderVisual(slide.visualType)}

            <View style={styles.slideTextContent}>
              <Text style={styles.headline}>{slide.headline}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Indicators & CTAs */}
      <View style={styles.bottomBar}>
        {/* Step Dots */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                currentIndex === idx && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.ctaWrapper}>
          <Button
            title={currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
            onPress={handleNext}
            variant="primary"
            size="lg"
            fullWidth
            icon={currentIndex === SLIDES.length - 1 ? undefined : <ArrowRight size={18} color="#FFFFFF" />}
            iconPosition="right"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitle: {
    ...Typography.heading2,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1.5,
  },
  skipText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  slidesScroll: {
    flex: 1,
  },
  slide: {
    width,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  visualContainer: {
    width: '100%',
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.md,
  },
  brandCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: Colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  loopPillsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  loopPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
  },
  loopPillText: {
    ...Typography.caption,
    fontWeight: '800',
    fontSize: 10,
    color: Colors.primary,
  },
  loopArrow: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '700',
  },
  pipelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  pipelineCard: {
    backgroundColor: Colors.surfaceAlt,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    minWidth: 80,
  },
  pipelineText: {
    ...Typography.caption,
    color: Colors.textPrimary,
    marginTop: 4,
    fontWeight: '600',
  },
  pipelineArrow: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '700',
  },
  scanBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.round,
    gap: 6,
  },
  scanBadgeText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '600',
  },
  familySyncBox: {
    alignItems: 'center',
    width: '100%',
  },
  familyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarBubble: {
    alignItems: 'center',
    padding: Spacing.xs,
  },
  avatarBubbleHighlight: {
    transform: [{ scale: 1.1 }],
  },
  avatarLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  syncLine: {
    width: 24,
    height: 2,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  speechBubble: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  speechText: {
    ...Typography.caption,
    color: Colors.primaryDark,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  slideTextContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  headline: {
    ...Typography.displayMedium,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  ctaWrapper: {
    width: '100%',
  },
});
