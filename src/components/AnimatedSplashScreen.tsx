import React, { useEffect, useRef, useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Animated, 
  TouchableOpacity 
} from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const videoSource = require('../../assets/videos/GHARLOOP.mp4');

interface AnimatedSplashScreenProps {
  onFinish?: () => void;
}

export const AnimatedSplashScreen: React.FC<AnimatedSplashScreenProps> = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const isFinished = useRef(false);

  const handleFinish = () => {
    if (isFinished.current) return;
    isFinished.current = true;

    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 450,
      useNativeDriver: true,
    }).start(() => {
      setVisible(false);
      if (onFinish) onFinish();
    });
  };

  const player = useVideoPlayer(videoSource, (p) => {
    p.loop = false;
    p.muted = true;
    p.play();
  });

  useEffect(() => {
    // 1. Listen for video completion event
    const subscription = player.addListener('playToEnd', () => {
      handleFinish();
    });

    // 2. Safety timeout fallback in case of platform variations
    const timeout = setTimeout(() => {
      handleFinish();
    }, 4200);

    return () => {
      subscription?.remove?.();
      clearTimeout(timeout);
    };
  }, [player]);

  if (!visible) return null;

  return (
    <Animated.View 
      style={[
        styles.container, 
        { opacity: fadeAnim }
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
    >
      <TouchableOpacity 
        style={styles.touchable} 
        activeOpacity={1} 
        onPress={handleFinish}
      >
        <VideoView
          player={player}
          style={styles.video}
          contentFit="cover"
          nativeControls={false}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999999,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  touchable: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  video: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
