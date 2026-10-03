import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  Animated, 
  Easing 
} from 'react-native';
import { 
  Zap, 
  ZapOff, 
  Image as ImageIcon, 
  RotateCcw, 
  Scan, 
  Sparkles,
  Camera
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';

interface CameraScanFrameProps {
  instructionText: string;
  subText?: string;
  onCapture: () => void;
  onGallerySelect?: () => void;
  aspectRatio?: number; // e.g. 1 for square, 1.4 for receipt
  actionButtonTitle?: string;
}

export const CameraScanFrame: React.FC<CameraScanFrameProps> = ({
  instructionText,
  subText,
  onCapture,
  onGallerySelect,
  aspectRatio = 1.25,
  actionButtonTitle = 'Capture & Analyze',
}) => {
  const [flashlightOn, setFlashlightOn] = useState(false);
  const scanAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [scanAnim]);

  const frameWidth = Dimensions.get('window').width - Spacing.xl * 2;
  const frameHeight = frameWidth * aspectRatio;

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, frameHeight - 4],
  });

  return (
    <View style={styles.container}>
      {/* Top Camera Controls */}
      <View style={styles.topControls}>
        <TouchableOpacity
          style={[styles.controlBtn, flashlightOn && styles.controlBtnActive]}
          onPress={() => setFlashlightOn(!flashlightOn)}
          activeOpacity={0.7}
        >
          {flashlightOn ? (
            <Zap size={20} color="#FFD700" />
          ) : (
            <ZapOff size={20} color="#FFFFFF" />
          )}
        </TouchableOpacity>

        <View style={styles.aiPill}>
          <Sparkles size={14} color="#4C8C68" />
          <Text style={styles.aiPillText}>AI Vision Active</Text>
        </View>

        {onGallerySelect ? (
          <TouchableOpacity
            style={styles.controlBtn}
            onPress={onGallerySelect}
            activeOpacity={0.7}
          >
            <ImageIcon size={20} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {/* Frame Center Area */}
      <View style={styles.frameContainer}>
        <View style={[styles.targetFrame, { width: frameWidth, height: frameHeight }]}>
          {/* Corner Brackets */}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          {/* Animated Scanning Laser Line */}
          <Animated.View
            style={[
              styles.scanLaser,
              {
                width: frameWidth - 16,
                transform: [{ translateY }],
              },
            ]}
          />

          {/* Center Guide Mock Graphic */}
          <View style={styles.guideContainer}>
            <Scan size={36} color="rgba(255, 255, 255, 0.3)" />
            <Text style={styles.guideText}>Align item inside frame</Text>
          </View>
        </View>
      </View>

      {/* Instruction labels */}
      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionText}>{instructionText}</Text>
        {subText && <Text style={styles.subText}>{subText}</Text>}
      </View>

      {/* Bottom Shutter Action */}
      <View style={styles.shutterContainer}>
        <TouchableOpacity
          style={styles.shutterButtonOuter}
          onPress={onCapture}
          activeOpacity={0.8}
        >
          <View style={styles.shutterButtonInner}>
            <Camera size={26} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <Text style={styles.shutterLabel}>{actionButtonTitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121815',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  topControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xs,
  },
  controlBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnActive: {
    backgroundColor: 'rgba(255, 215, 0, 0.25)',
  },
  aiPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
    gap: 6,
  },
  aiPillText: {
    ...Typography.caption,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  frameContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.md,
  },
  targetFrame: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    overflow: 'hidden',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#4C8C68',
  },
  topLeft: {
    top: 6,
    left: 6,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 6,
  },
  topRight: {
    top: 6,
    right: 6,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 6,
  },
  bottomLeft: {
    bottom: 6,
    left: 6,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 6,
  },
  bottomRight: {
    bottom: 6,
    right: 6,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 6,
  },
  scanLaser: {
    position: 'absolute',
    top: 2,
    left: 8,
    height: 2.5,
    backgroundColor: '#4C8C68',
    borderRadius: 2,
    shadowColor: '#4C8C68',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 4,
  },
  guideContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideText: {
    ...Typography.caption,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: Spacing.xs,
  },
  instructionsContainer: {
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },
  instructionText: {
    ...Typography.heading2,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subText: {
    ...Typography.bodySmall,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginTop: 4,
  },
  shutterContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Spacing.lg,
  },
  shutterButtonOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: Spacing.xs,
  },
  shutterButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterLabel: {
    ...Typography.caption,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
});
