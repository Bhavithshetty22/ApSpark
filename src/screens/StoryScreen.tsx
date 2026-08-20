import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Profile } from '../types';

interface StoryScreenProps {
  profile?: Profile;
  onClose?: () => void;
}

const { width } = Dimensions.get('window');

export const StoryScreen: React.FC<StoryScreenProps> = ({ profile, onClose }) => {
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const progress = useSharedValue(0);

  const stories = [
    {
      image: profile?.image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      quote: profile?.quote || "IT'S YOU THAT\nI ADORE,\nAS WE DRIFT\nINTO THE\nNIGHT",
    },
    {
      image: profile?.secondaryImage || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
      quote: "LATE NIGHT\nPLAYLISTS &\nSEASIDE\nWALKS",
    },
    {
      image: profile?.galleryImages?.[2] || 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
      quote: "FINDING BEAUTY\nIN THE\nQUIET PLACES",
    },
  ];

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: 5000,
      easing: Easing.linear,
    });

    const timer = setTimeout(() => {
      if (activeSegmentIndex < stories.length - 1) {
        setActiveSegmentIndex((prev) => prev + 1);
      } else {
        if (onClose) onClose();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [activeSegmentIndex]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const handleTapScreen = (evt: any) => {
    const x = evt.nativeEvent.locationX;
    if (x < width * 0.35) {
      // Tap left -> Previous segment
      if (activeSegmentIndex > 0) {
        setActiveSegmentIndex((prev) => prev - 1);
      }
    } else {
      // Tap right -> Next segment
      if (activeSegmentIndex < stories.length - 1) {
        setActiveSegmentIndex((prev) => prev + 1);
      } else {
        if (onClose) onClose();
      }
    }
  };

  const handleSendAnswer = () => {
    if (!answer.trim()) return;
    setToastMessage(`Sent to ${name}! 📩`);
    setAnswer('');
    setTimeout(() => setToastMessage(null), 2500);
  };

  const currentStory = stories[activeSegmentIndex];
  const name = profile?.name || 'Elizabeth';
  const age = profile?.age || 21;

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image source={{ uri: currentStory.image }} style={styles.backgroundImage} resizeMode="cover" />

      {/* Dark Vignette Gradient */}
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'transparent', 'rgba(0,0,0,0.75)']}
        locations={[0, 0.4, 1]}
        style={styles.gradientOverlay}
      />

      {/* Screen Tap Navigator */}
      <TouchableWithoutFeedback onPress={handleTapScreen}>
        <View style={styles.touchArea} />
      </TouchableWithoutFeedback>

      <SafeAreaView style={styles.safeArea} pointerEvents="box-none">
        {/* Top Story Progress Bars */}
        <View style={styles.progressBarContainer}>
          {stories.map((_, idx) => (
            <View key={idx} style={styles.progressTrack}>
              {idx === activeSegmentIndex ? (
                <Animated.View style={[styles.progressFill, progressStyle]} />
              ) : (
                <View
                  style={[
                    styles.progressFill,
                    { width: idx < activeSegmentIndex ? '100%' : '0%' },
                  ]}
                />
              )}
            </View>
          ))}
        </View>

        {/* Toast Notification */}
        {toastMessage && (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        )}

        {/* User Pill Header */}
        <View style={styles.headerPillContainer}>
          <TouchableOpacity style={styles.userPill} activeOpacity={0.8} onPress={onClose}>
            <Image
              source={{
                uri:
                  profile?.audioTrack?.avatar ||
                  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
              }}
              style={styles.avatar}
            />
            <View style={styles.userMeta}>
              <View style={styles.nameOnlineRow}>
                <Text style={styles.userName}>
                  {name} {age}
                </Text>
                <View style={styles.onlineDot} />
              </View>

              <TouchableOpacity
                style={styles.audioRow}
                onPress={() => setIsPlayingAudio(!isPlayingAudio)}
              >
                <Text style={styles.audioPause}>{isPlayingAudio ? '||' : '▶'}</Text>
                <Text style={styles.audioText} numberOfLines={1}>
                  {profile?.audioTrack
                    ? `${profile.audioTrack.artist} - "${profile.audioTrack.title}"`
                    : 'Cigarettes After Sex - "Sunsetz"'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>

        {/* Typography Overlay */}
        <View style={styles.typographyContainer} pointerEvents="none">
          <Text style={styles.typographyText}>{currentStory.quote}</Text>
        </View>

        {/* Bottom Bar: Input Bar + Heart Button */}
        <View style={styles.bottomBarContainer}>
          <View style={styles.inputPill}>
            <TextInput
              style={styles.inputField}
              placeholder="Enter your answer..."
              placeholderTextColor="#9999A0"
              value={answer}
              onChangeText={setAnswer}
            />
            <TouchableOpacity
              style={styles.sendButton}
              onPress={handleSendAnswer}
              activeOpacity={0.8}
            >
              <Feather name="arrow-up" color="#FFFFFF" size={18} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.storyHeartBtn, isLiked && styles.storyHeartBtnActive]}
            onPress={() => setIsLiked(!isLiked)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              color={isLiked ? '#FF3B7A' : '#FFFFFF'}
              size={22}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0F0F12',
    position: 'relative',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  touchArea: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    zIndex: 2,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFBD14',
    borderRadius: 2,
  },
  toast: {
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 8,
  },
  toastText: {
    color: '#4ADE80',
    fontSize: 13,
    fontWeight: '700',
  },
  headerPillContainer: {
    marginTop: 14,
    alignSelf: 'flex-start',
  },
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 30, 36, 0.65)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  userMeta: {
    justifyContent: 'center',
  },
  nameOnlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginRight: 6,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4ADE80',
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  audioPause: {
    color: '#C0C0C8',
    fontSize: 10,
    fontWeight: '800',
    marginRight: 4,
  },
  audioText: {
    color: '#C0C0C8',
    fontSize: 11,
    fontWeight: '500',
    maxWidth: 160,
  },
  typographyContainer: {
    marginVertical: 'auto',
    paddingHorizontal: 6,
  },
  typographyText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 40,
    letterSpacing: -1,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  bottomBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 12,
  },
  inputPill: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(40, 40, 46, 0.75)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  inputField: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E65C00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyHeartBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(40, 40, 46, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  storyHeartBtnActive: {
    backgroundColor: 'rgba(255, 59, 122, 0.25)',
    borderColor: 'rgba(255, 59, 122, 0.5)',
  },
});
