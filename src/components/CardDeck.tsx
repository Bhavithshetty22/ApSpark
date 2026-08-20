import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { CardItem } from './CardItem';
import { Profile } from '../types';

interface CardDeckProps {
  profiles: Profile[];
  onSwipeLeft?: (profile: Profile) => void;
  onSwipeRight?: (profile: Profile) => void;
  onSuperlike?: (profile: Profile) => void;
  onBoost?: () => void;
  onCardPress?: (profile: Profile) => void;
}

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.3;

export const CardDeck: React.FC<CardDeckProps> = ({
  profiles,
  onSwipeLeft,
  onSwipeRight,
  onSuperlike,
  onBoost,
  onCardPress,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  const handleSwipeComplete = (direction: 'left' | 'right' | 'up') => {
    const profile = profiles[currentIndex];
    if (direction === 'left' && onSwipeLeft) onSwipeLeft(profile);
    if (direction === 'right' && onSwipeRight) onSwipeRight(profile);
    if (direction === 'up' && onSuperlike) onSuperlike(profile);

    translateX.value = 0;
    translateY.value = 0;
    setCurrentIndex((prev) => prev + 1);
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (event.translationY < -SWIPE_THRESHOLD * 1.2) {
        translateY.value = withTiming(-width * 1.5, { duration: 250 }, () => {
          runOnJS(handleSwipeComplete)('up');
        });
      } else if (event.translationX > SWIPE_THRESHOLD) {
        translateX.value = withTiming(width * 1.5, { duration: 250 }, () => {
          runOnJS(handleSwipeComplete)('right');
        });
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        translateX.value = withTiming(-width * 1.5, { duration: 250 }, () => {
          runOnJS(handleSwipeComplete)('left');
        });
      } else {
        translateX.value = withSpring(0, { damping: 18, stiffness: 130 });
        translateY.value = withSpring(0, { damping: 18, stiffness: 130 });
      }
    });

  const topCardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-width / 2, 0, width / 2],
      [-12, 0, 12],
      Extrapolate.CLAMP
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const nextCardStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [0.93, 1],
      Extrapolate.CLAMP
    );
    const translateYPos = interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [-16, 0],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }, { translateY: translateYPos }],
    };
  });

  const triggerLike = () => {
    if (!currentProfile) return;
    translateX.value = withTiming(width * 1.5, { duration: 300 }, () => {
      runOnJS(handleSwipeComplete)('right');
    });
  };

  const triggerReject = () => {
    if (!currentProfile) return;
    translateX.value = withTiming(-width * 1.5, { duration: 300 }, () => {
      runOnJS(handleSwipeComplete)('left');
    });
  };

  const triggerSuperlike = () => {
    if (!currentProfile) return;
    translateY.value = withTiming(-width * 1.5, { duration: 300 }, () => {
      runOnJS(handleSwipeComplete)('up');
    });
  };

  const triggerRewind = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const resetDeck = () => {
    setCurrentIndex(0);
  };

  if (currentIndex >= profiles.length) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconWrap}>
          <LinearGradient colors={['#1A1A20', '#2A1A22']} style={styles.emptyIconGrad}>
            <Ionicons name="heart-dislike-outline" color="#FF3B7A" size={40} />
          </LinearGradient>
        </View>
        <Text style={styles.emptyTitle}>You've seen everyone!</Text>
        <Text style={styles.emptySubtitle}>Check back later for new profiles from AP Shah campus.</Text>
        <TouchableOpacity style={styles.resetButton} onPress={resetDeck} activeOpacity={0.8}>
          <LinearGradient colors={['#FF3B7A', '#D4246B']} style={styles.resetGradient}>
            <Feather name="rotate-ccw" color="#FFFFFF" size={18} style={{ marginRight: 8 }} />
            <Text style={styles.resetText}>Restart Deck</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Cards Stack */}
      <View style={styles.deckArea}>
        {nextProfile && (
          <Animated.View style={[styles.cardWrapper, styles.nextCardPosition, nextCardStyle]}>
            <CardItem profile={nextProfile} />
          </Animated.View>
        )}

        {currentProfile && (
          <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.cardWrapper, topCardStyle]}>
              <TouchableOpacity
                activeOpacity={0.95}
                onPress={() => onCardPress && onCardPress(currentProfile)}
              >
                <CardItem profile={currentProfile} />
              </TouchableOpacity>
            </Animated.View>
          </GestureDetector>
        )}
      </View>

      {/* Action Buttons Row */}
      <View style={styles.actionRow}>
        {/* Rewind */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.rewindBtn, currentIndex === 0 && styles.disabledBtn]}
          onPress={triggerRewind}
          disabled={currentIndex === 0}
          activeOpacity={0.8}
        >
          <Feather name="rotate-ccw" color="#FFBD14" size={19} />
        </TouchableOpacity>

        {/* Reject */}
        <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]} onPress={triggerReject} activeOpacity={0.8}>
          <Feather name="x" color="#C0C0C8" size={26} />
        </TouchableOpacity>

        {/* Like (center hero) */}
        <View style={styles.likeWrapper}>
          {/* Outer glow ring */}
          <View style={styles.likeGlow} />
          <TouchableOpacity onPress={triggerLike} activeOpacity={0.85} style={styles.likeBtnOuter}>
            <LinearGradient
              colors={['#FF3B7A', '#D4246B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.likeGradient}
            >
              <Ionicons name="heart" color="#FFFFFF" size={30} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Superlike */}
        <TouchableOpacity style={[styles.actionBtn, styles.superlikeBtn]} onPress={triggerSuperlike} activeOpacity={0.8}>
          <Ionicons name="star" color="#00D2FF" size={21} />
        </TouchableOpacity>

        {/* Boost */}
        <TouchableOpacity style={[styles.actionBtn, styles.boostBtn]} onPress={onBoost} activeOpacity={0.8}>
          <Ionicons name="flash" color="#A855F7" size={19} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  deckArea: {
    width: '100%',
    height: 480,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardWrapper: {
    position: 'absolute',
  },
  nextCardPosition: {
    top: 10,
  },

  // Action Row
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    gap: 12,
  },
  actionBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  rewindBtn: {
    backgroundColor: '#1C1A10',
    borderColor: '#3A3218',
  },
  rejectBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E1E24',
    borderColor: '#30303A',
  },
  superlikeBtn: {
    backgroundColor: '#0D1F2A',
    borderColor: 'rgba(0, 210, 255, 0.25)',
  },
  boostBtn: {
    backgroundColor: '#1A0F2A',
    borderColor: 'rgba(168, 85, 247, 0.25)',
  },
  disabledBtn: {
    opacity: 0.3,
  },

  // Like Center Hero
  likeWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeGlow: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255, 59, 122, 0.25)',
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  likeBtnOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.55,
    shadowRadius: 18,
  },
  likeGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Empty State
  emptyContainer: {
    height: 540,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIconWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A1A22',
  },
  emptyIconGrad: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: '#5E5E6A',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 28,
    lineHeight: 20,
  },
  resetButton: {
    borderRadius: 28,
    overflow: 'hidden',
  },
  resetGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  resetText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
